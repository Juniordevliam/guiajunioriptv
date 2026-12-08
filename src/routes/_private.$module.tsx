import { createFileRoute } from '@tanstack/react-router';
import { ModuleScreen } from '@/features/modules/module-screen';

export const Route = createFileRoute('/_private/$module')({ component: ModuleRoute });

function ModuleRoute() {
  const { module } = Route.useParams();
  return <ModuleScreen key={module} slug={module} />;
}
