import { render, screen } from '@testing-library/react-native';

import { Card } from '../card';
import { Text } from '../text';

describe('Card', () => {
  it('renders its children and forwards view props', async () => {
    await render(
      <Card testID="card" accessibilityLabel="Summary">
        <Text>Content</Text>
      </Card>,
    );
    expect(screen.getByTestId('card')).toHaveTextContent('Content');
    expect(screen.getByLabelText('Summary')).toBeTruthy();
  });
});
