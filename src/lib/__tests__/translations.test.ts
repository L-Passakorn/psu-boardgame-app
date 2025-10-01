import { getTranslation, createTranslationFunction } from '../translations';

const mockTranslations = {
  common: {
    newGame: 'New Game',
    howToPlay: 'How to Play'
  },
  game: {
    title: 'Campus Chaos'
  }
};

describe('Translation Utilities', () => {
  test('getTranslation returns correct translation for valid key', () => {
    const result = getTranslation(mockTranslations, 'common.newGame');
    expect(result).toBe('New Game');
  });

  test('getTranslation returns fallback for invalid key', () => {
    const result = getTranslation(mockTranslations, 'invalid.key', 'Fallback');
    expect(result).toBe('Fallback');
  });

  test('getTranslation returns key itself when no fallback provided', () => {
    const result = getTranslation(mockTranslations, 'invalid.key');
    expect(result).toBe('invalid.key');
  });

  test('createTranslationFunction creates working translation function', () => {
    const t = createTranslationFunction(mockTranslations);
    expect(t('game.title')).toBe('Campus Chaos');
    expect(t('invalid.key', 'Default')).toBe('Default');
  });
});