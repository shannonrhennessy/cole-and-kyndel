import { Heart, Music, Star, Video, Settings, Play, ChevronRight, ChevronLeft, Save, Trash2, Plus } from 'lucide-react';

export interface Question {
  id: string;
  text: string;
  videoUrl: string;
  imageUrl: string;
  iconType: 'food' | 'animal' | 'social' | 'argument' | 'travel' | 'dance' | 'heart' | 'star' | 'personality' | 'crazy' | 'peeve' | 'money' | 'treat' | 'celebrity' | 'romance' | 'love';
}

export const INITIAL_QUESTIONS: Question[] = [
  { id: '1', text: "What is Kyndel's favorite food?", videoUrl: '', imageUrl: '', iconType: 'food' },
  { id: '2', text: "If Kyndel were an animal, what animal would she be?", videoUrl: '', imageUrl: '', iconType: 'animal' },
  { id: '3', text: "Between you and Kyndel, who is more extroverted?", videoUrl: '', imageUrl: '', iconType: 'social' },
  { id: '4', text: "Who is the first to apologize after an argument?", videoUrl: '', imageUrl: '', iconType: 'argument' },
  { id: '5', text: "What is Kyndel's dream vacation spot?", videoUrl: '', imageUrl: '', iconType: 'travel' },
  { id: '6', text: "What is Kyndel's go-to dance move?", videoUrl: '', imageUrl: '', iconType: 'dance' },
  { id: '7', text: "What is Kyndel's favorite thing about you?", videoUrl: '', imageUrl: '', iconType: 'heart' },
  { id: '8', text: "What is your favorite physical feature of Kyndel's?", videoUrl: '', imageUrl: '', iconType: 'star' },
  { id: '9', text: "What is your favorite thing about Kyndel's personality?", videoUrl: '', imageUrl: '', iconType: 'personality' },
  { id: '10', text: "What do you do that drives Kyndel the craziest?", videoUrl: '', imageUrl: '', iconType: 'crazy' },
  { id: '11', text: "What is your biggest pet peeve that Kyndel does?", videoUrl: '', imageUrl: '', iconType: 'peeve' },
  { id: '12', text: "If Kyndel won the lottery, what are the first two things she would do with the money?", videoUrl: '', imageUrl: '', iconType: 'money' },
  { id: '13', text: "On a whim, you decide to get Kyndel a little treat. What is it?", videoUrl: '', imageUrl: '', iconType: 'treat' },
  { id: '14', text: "Who is your celebrity crush? Who is Kyndel's celebrity crush?", videoUrl: '', imageUrl: '', iconType: 'celebrity' },
  { id: '15', text: "What is the most romantic thing Kyndel has ever done for you?", videoUrl: '', imageUrl: '', iconType: 'romance' },
  { id: '16', text: "Complete the sentence: I knew I had found the love of my life when…", videoUrl: '', imageUrl: '', iconType: 'love' },
];
