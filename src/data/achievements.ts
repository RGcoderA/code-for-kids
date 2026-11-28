import type { Achievement } from '@/types'

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first_steps',
    name: 'First Steps',
    description: 'Complete your first lesson.',
    xp_reward: 25,
    icon: 'footprints',
  },
  {
    id: 'python_explorer',
    name: 'Python Explorer',
    description: 'Complete five lessons.',
    xp_reward: 75,
    icon: 'compass',
  },
  {
    id: 'logic_master',
    name: 'Logic Master',
    description: 'Complete ten logic challenges.',
    xp_reward: 100,
    icon: 'brain',
  },
  {
    id: 'loop_champion',
    name: 'Loop Champion',
    description: 'Complete the loops curriculum.',
    xp_reward: 120,
    icon: 'refresh-cw',
  },
  {
    id: 'game_creator',
    name: 'Game Creator',
    description: 'Complete your first project lesson.',
    xp_reward: 150,
    icon: 'gamepad-2',
  },
  {
    id: 'python_hero',
    name: 'Python Hero',
    description: 'Complete the beginner course path.',
    xp_reward: 250,
    icon: 'trophy',
  },
  {
    id: 'hello_runner',
    name: 'Hello Runner',
    description: 'Run your first program in the studio.',
    xp_reward: 15,
    icon: 'play',
  },
  {
    id: 'project_saver',
    name: 'Project Saver',
    description: 'Save a project for the first time.',
    xp_reward: 20,
    icon: 'save',
  },
]
