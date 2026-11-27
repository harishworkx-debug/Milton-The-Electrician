import { useParams } from 'react-router-dom';
import { services } from '../data/services';
import { serviceAreas } from '../data/serviceAreas';
import ServiceDetail from './ServiceDetail';
import AreaDetail from './AreaDetail';
import NotFound from './NotFound';

export default function ServiceOrAreaDetail() {
  const { slug } = useParams<{ slug: string }>();
  if (slug && services.some((s) => s.slug === slug)) return <ServiceDetail />;
  if (slug && serviceAreas.some((a) => a.slug === slug)) return <AreaDetail />;
  return <NotFound />;
}
