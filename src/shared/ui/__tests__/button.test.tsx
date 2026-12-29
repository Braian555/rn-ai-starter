import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { colorScheme } from 'nativewind';
import { ActivityIndicator } from 'react-native';

import colors from '@/shared/theme/colors';

import { Button } from '../button';

jest.mock('react-native/Libraries/Components/ActivityIndicator/ActivityIndicator', () => ({
  __esModule: true,
  default: jest.fn(() => null),
}));

const spinnerColor = () => jest.mocked(ActivityIndicator).mock.lastCall?.[0].color;

afterEach(async () => {
  await act(() => colorScheme.set('light'));
});

describe('Button', () => {
  it('calls onPress when enabled', async () => {
    const onPress = jest.fn();
    await render(<Button title="Save" onPress={onPress} />);
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button).toBeEnabled();
    expect(button).not.toBeBusy();
    await fireEvent.press(button);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('exposes the disabled state and ignores presses', async () => {
    const onPress = jest.fn();
    await render(<Button title="Save" disabled onPress={onPress} />);
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button).toBeDisabled();
    await fireEvent.press(button);
    expect(onPress).not.toHaveBeenCalled();
  });

  it('keeps its name and is busy while loading', async () => {
    const onPress = jest.fn();
    await render(<Button title="Save" loading onPress={onPress} />);
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button).toBeBusy();
    expect(button).toBeDisabled();
    expect(screen.queryByText('Save')).toBeNull();
    await fireEvent.press(button);
    expect(onPress).not.toHaveBeenCalled();
  });

  it('exposes the selected state', async () => {
    await render(<Button title="Dark" aria-selected />);
    expect(screen.getByRole('button', { name: 'Dark' })).toBeSelected();
  });

  it('shows a spinner that contrasts with each variant and scheme', async () => {
    await render(<Button title="Save" loading />);
    expect(spinnerColor()).toBe(colors.primary.contrast);

    await render(<Button title="Save" loading variant="secondary" />);
    expect(spinnerColor()).toBe(colors.content.DEFAULT);

    await act(() => colorScheme.set('dark'));
    expect(spinnerColor()).toBe(colors.content.dark);
  });
});
