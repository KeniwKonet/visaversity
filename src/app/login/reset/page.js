import SimpleForm from '@/components/SimpleForm';
import { updatePassword } from '@/app/actions/auth';

export const metadata = { title: 'Choose a new password' };

export default function Page() {
  return (
    <SimpleForm
      title="Choose a new"
      accent="password"
      intro="Use at least 8 characters."
      action={updatePassword}
      fields={[{ name: 'password', label: 'New password', type: 'password', autoComplete: 'new-password', minLength: 8, required: true }]}
      submit="Save password"
    />
  );
}
