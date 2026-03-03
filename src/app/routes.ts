import { createBrowserRouter } from 'react-router';
import { Root } from './Root';
import { Home } from './pages/Home';
import { Crops } from './pages/Crops';
import { CropDetail } from './pages/CropDetail';
import { Market } from './pages/Market';
import { Weather } from './pages/Weather';
import { Schemes } from './pages/Schemes';
import { Recommendation } from './pages/Recommendation';
import { Contact } from './pages/Contact';
import { NotFound } from './pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: 'crops', Component: Crops },
      { path: 'crops/:id', Component: CropDetail },
      { path: 'market', Component: Market },
      { path: 'weather', Component: Weather },
      { path: 'schemes', Component: Schemes },
      { path: 'recommendation', Component: Recommendation },
      { path: 'contact', Component: Contact },
      { path: '*', Component: NotFound },
    ],
  },
]);
