import { fireEvent, render, screen, waitFor } from '@testing-library/react';

jest.mock('./utility/ResolveProfileImagePath', () => ({
  resolveProfileImagePath: jest.fn((imagePath) => imagePath),
}));

import App from './App';
import { linksData } from './linksData';

test('shows the new downloads on the downloads route', async () => {
  window.history.pushState({}, '', '/downloads');

  render(<App />);

  await waitFor(() => {
    expect(screen.getByText('MTNS - Lost Track Of Time edit')).toBeInTheDocument();
    expect(screen.getByText('Put Your Hands Where My Eyes Could See')).toBeInTheDocument();
    expect(screen.getByText("Drake x Loe Shimmy - I'm Spent")).toBeInTheDocument();
  });
});

test('places the Downloads link under Music', () => {
  const downloadsLink = linksData.links.find(({ linkText }) => linkText === 'Downloads');
  expect(downloadsLink.group).toBe('Music');
});

test('shows the mailing list form', async () => {
  window.history.pushState({}, '', '/');

  render(<App />);

  expect(await screen.findByRole('region', { name: 'Mailing list' })).toBeInTheDocument();
  expect(screen.getByRole('textbox', { name: 'Email Address' })).toBeInTheDocument();
  const subscribeButton = screen.getByRole('button', { name: 'Subscribe' });
  expect(
    screen.getByText(
      'Join the list for new music, mixes, and occasional updates. No spam, just a direct line to stay connected beyond the algorithm.'
    )
  ).toBeInTheDocument();
  await waitFor(() => {
    expect(
      document.querySelector('script[src="https://f.convertkit.com/ckjs/ck.5.js"]')
    ).toBeInTheDocument();
  });
  const form = subscribeButton.closest('form');
  const formOptions = JSON.parse(form.dataset.options);
  expect(formOptions.settings.after_subscribe).toEqual({
    action: 'message',
    success_message: '🤝 check your email to confirm your subscription.',
    redirect_url: '',
  });
  expect(formOptions.settings.recaptcha.enabled).toBe(true);
  expect(form.querySelector('[data-element="errors"]')).toBeInTheDocument();
  expect(form.querySelector('[data-element="fields"] .formkit-input')).toBeInTheDocument();
  expect(form.querySelector(".formkit-field")).toBeInTheDocument();
  expect(subscribeButton).toHaveAttribute('data-element', 'submit');

  fireEvent(
    form,
    new window.CustomEvent('ckjs:submission:complete', {
      bubbles: true,
      detail: { uid: 'cf970fa2cb' },
    })
  );
  expect(
    await screen.findByText('🤝 check your email to confirm your subscription.')
  ).toBeInTheDocument();
});

test('shows the mailing list form on the updates page', async () => {
  window.history.pushState({}, '', '/updates');

  render(<App />);

  expect(await screen.findByRole('region', { name: 'Mailing list' })).toBeInTheDocument();
  expect(screen.getByRole('textbox', { name: 'Email Address' })).toBeInTheDocument();
  expect(
    screen.getByText(
      'Join the list for new music, mixes, and occasional updates. No spam, just a direct line to stay connected beyond the algorithm.'
    )
  ).toBeInTheDocument();
});

test('shows the email confirmation message', async () => {
  window.history.pushState({}, '', '/confirm-email');

  render(<App />);

  expect(
    await screen.findByText('🤝 check your email to confirm your subscription.')
  ).toBeInTheDocument();
  expect(screen.getByRole('link', { name: '← Get me out of here. (back 🏠)' })).toHaveAttribute(
    'href',
    '/'
  );
});

test('shows the confirmed message and home link', async () => {
  window.history.pushState({}, '', '/confirmed');

  render(<App />);

  expect(await screen.findByText('Thanks for confirming.')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: '← Get me out of here. (back 🏠)' })).toHaveAttribute(
    'href',
    '/'
  );
});

test('shows a redirect status on the freeform route', async () => {
  window.history.pushState({}, '', '/freeform');

  render(<App />);

  expect(await screen.findByRole('status')).toHaveTextContent('Loading streaming links...');
});

test('shows SoundCloud mixes from newest to oldest', async () => {
  window.history.pushState({}, '', '/mixes');

  const { container } = render(<App />);

  expect(container.querySelector('.App')).toHaveStyle({ width: '100%' });
  const players = await screen.findAllByTitle(/SoundCloud player/);
  expect(players).toHaveLength(3);
  expect(players[0]).toHaveAttribute('height', '300');
  expect(players[0]).toHaveAttribute('width', '100%');
  expect(players[0].parentElement.className).toContain('mixPreviewWrapper');
  expect(players[0]).toHaveAttribute(
    'title',
    'open tabs [003] - house/deep house/edits + groove adjacent SoundCloud player'
  );
  expect(players[1]).toHaveAttribute(
    'title',
    'open tabs [002] - house/ukg + groove adjacent SoundCloud player'
  );
  expect(players[2]).toHaveAttribute(
    'title',
    "open tabs [001] - 80's funk/r&b + groove adjacent SoundCloud player"
  );
  expect(
    screen.getByRole('link', { name: 'open tabs [003] - house/deep house/edits + groove adjacent' })
  ).toHaveAttribute('href', 'https://soundcloud.com/summers-over/open-tabs-003');
});
