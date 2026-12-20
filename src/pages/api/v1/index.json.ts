import { site } from '../../../data/profile';
import { endpoints, json } from './_data';
export const GET = () =>
  json({
    description: 'API pública del portafolio de Juan Carlos Lacruz. Solo lectura, JSON, sin autenticación.',
    endpoints: Object.keys(endpoints).map((k) => `${site.url}/api/v1/${k}`),
  });
