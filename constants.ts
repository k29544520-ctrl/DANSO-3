import { Note, HoleConfig } from './types';

// Based on user request:
// Tae (태) = F (High) - All open
// Hwang (황) = Eb - 1 closed (Hole 1)
// Mu (무) = C# - 2 closed (Hole 1+2)
// Im (임) = B - 3 closed (Hole 1+2+3)
// Jung (중) = A - 4 closed (Hole 1+2+3+4)

export const NOTES: Record<string, Note> = {
  TAE: {
    id: 'tae',
    name: '태',
    hanja: '汰',
    western: 'F',
    frequency: 698.46, // F5
    description: '모두 열었을 때',
    color: 'text-pink-500',
  },
  HWANG: {
    id: 'hwang',
    name: '황',
    hanja: '潢',
    western: 'Eb',
    frequency: 622.25, // Eb5
    description: '제 1공 막기',
    color: 'text-amber-500',
  },
  MU: {
    id: 'mu',
    name: '무',
    hanja: '無',
    western: 'C#',
    frequency: 554.37, // C#5
    description: '제 2공까지 막기',
    color: 'text-green-600',
  },
  IM: {
    id: 'im',
    name: '임',
    hanja: '林',
    western: 'B',
    frequency: 493.88, // B4
    description: '제 3공까지 막기',
    color: 'text-blue-600',
  },
  JUNG: {
    id: 'jung',
    name: '중',
    hanja: '仲',
    western: 'A',
    frequency: 440.00, // A4
    description: '제 4공까지 모두 막기',
    color: 'text-purple-600',
  }
};

export const INVALID_NOTE: Note = {
  id: 'invalid',
  name: '?',
  hanja: '',
  western: '-',
  frequency: 0,
  description: '',
  color: 'text-stone-300',
};

// Holes configuration
// Note: id 0 corresponds to array index 0 in fingering state.
// User requested: Hole 1 is First (Back), Hole 2 is Second (Top Front), etc.
export const HOLES: HoleConfig[] = [
  { id: 0, label: '제 1공', isBack: true },
  { id: 1, label: '제 2공', isBack: false },
  { id: 2, label: '제 3공', isBack: false },
  { id: 3, label: '제 4공', isBack: false },
  { id: 4, label: '제 5공', isBack: false },
];