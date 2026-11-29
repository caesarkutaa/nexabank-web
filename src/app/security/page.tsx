// Route wrapper: makes /security render the SecurityPage component.
import SecurityPage from '../../components/pages/SecurityPage';

export const metadata = { title: 'Security' };

export default function Page() {
  return <SecurityPage />;
}