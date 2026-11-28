import { useEffect, useRef } from 'react'
import * as Blockly from 'blockly'
import 'blockly/blocks'
import { generatePythonFromWorkspace, registerCustomBlocks } from '@/blockly/blocks'
import { DEFAULT_START_WORKSPACE } from '@/blockly/defaultWorkspace'
import { TOOLBOX } from '@/blockly/toolbox'

let blocksRegistered = false

export interface BlocklyWorkspaceHandle {
  getPython: () => string
  getWorkspaceJson: () => object
  loadWorkspaceJson: (json: object) => void
  undo: () => void
  redo: () => void
  zoomIn: () => void
  zoomOut: () => void
  reset: () => void
  resize: () => void
}

interface Props {
  initialWorkspace?: object | null
  onChange?: (python: string, workspaceJson: object) => void
  onReady?: (handle: BlocklyWorkspaceHandle) => void
}

function loadDefaultStart(workspace: Blockly.WorkspaceSvg) {
  workspace.clear()
  Blockly.serialization.workspaces.load(
    structuredClone(DEFAULT_START_WORKSPACE) as object,
    workspace,
  )
}

export function BlocklyWorkspace({ initialWorkspace, onChange, onReady }: Props) {
  const hostRef = useRef<HTMLDivElement>(null)
  const workspaceRef = useRef<Blockly.WorkspaceSvg | null>(null)
  const onChangeRef = useRef(onChange)
  onChangeRef.current = onChange

  useEffect(() => {
    if (!hostRef.current || workspaceRef.current) return

    if (!blocksRegistered) {
      registerCustomBlocks()
      blocksRegistered = true
    }

    const host = hostRef.current
    const workspace = Blockly.inject(host, {
      toolbox: TOOLBOX,
      renderer: 'zelos',
      theme: Blockly.Themes.Zelos,
      grid: { spacing: 20, length: 3, colour: '#bae6fd', snap: true },
      zoom: {
        controls: true,
        wheel: true,
        startScale: 0.9,
        maxScale: 2,
        minScale: 0.35,
        scaleSpeed: 1.15,
      },
      trashcan: true,
      move: { scrollbars: true, drag: true, wheel: true },
      media: 'https://unpkg.com/blockly/media/',
      // Avoid scroll/size glitches when the parent flex box resizes
      sounds: false,
    })

    workspaceRef.current = workspace

    const emit = () => {
      const python = generatePythonFromWorkspace(workspace)
      const json = Blockly.serialization.workspaces.save(workspace)
      onChangeRef.current?.(python, json)
    }

    workspace.addChangeListener((event: Blockly.Events.Abstract) => {
      if (event.isUiEvent) return
      emit()
    })

    let resizeRaf = 0
    const resize = () => {
      cancelAnimationFrame(resizeRaf)
      resizeRaf = requestAnimationFrame(() => {
        if (!workspaceRef.current || !hostRef.current) return
        // Force the injected SVG to match the host box before Blockly measures
        const rect = hostRef.current.getBoundingClientRect()
        if (rect.width < 40 || rect.height < 40) return
        Blockly.svgResize(workspace)
      })
    }

    const handle: BlocklyWorkspaceHandle = {
      getPython: () => generatePythonFromWorkspace(workspace),
      getWorkspaceJson: () => Blockly.serialization.workspaces.save(workspace),
      loadWorkspaceJson: (json: object) => {
        workspace.clear()
        Blockly.serialization.workspaces.load(json, workspace)
        emit()
        resize()
      },
      undo: () => workspace.undo(false),
      redo: () => workspace.undo(true),
      zoomIn: () => {
        workspace.zoomCenter(1)
        resize()
      },
      zoomOut: () => {
        workspace.zoomCenter(-1)
        resize()
      },
      reset: () => {
        loadDefaultStart(workspace)
        emit()
        resize()
      },
      resize,
    }

    if (initialWorkspace) {
      try {
        Blockly.serialization.workspaces.load(initialWorkspace, workspace)
      } catch {
        loadDefaultStart(workspace)
      }
    } else {
      loadDefaultStart(workspace)
    }

    emit()
    onReady?.(handle)

    const ro = new ResizeObserver(() => resize())
    ro.observe(host)
    if (host.parentElement) ro.observe(host.parentElement)

    window.addEventListener('resize', resize)
    window.visualViewport?.addEventListener('resize', resize)
    document.fonts?.ready?.then(() => resize()).catch(() => undefined)

    // Settle after layout / fonts / challenge banners
    resize()
    requestAnimationFrame(() => {
      resize()
      setTimeout(resize, 50)
      setTimeout(resize, 250)
      setTimeout(resize, 600)
    })

    return () => {
      cancelAnimationFrame(resizeRaf)
      window.removeEventListener('resize', resize)
      window.visualViewport?.removeEventListener('resize', resize)
      ro.disconnect()
      workspace.dispose()
      workspaceRef.current = null
    }
    // intentionally mount once
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div
      ref={hostRef}
      className="blockly-host"
      aria-label="Blocks workspace"
    />
  )
}
