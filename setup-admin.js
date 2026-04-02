import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://idkdqopimhjfijmkvqgj.supabase.co';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseServiceKey) {
  console.error('SUPABASE_SERVICE_ROLE_KEY environment variable is not set');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

const adminEmail = 'admin@jetlinecargo.com';
const adminPassword = 'JetlineAdmin2024!';

async function setupAdmin() {
  try {
    console.log('Creating admin user...');

    const { data, error } = await supabase.auth.admin.createUser({
      email: adminEmail,
      password: adminPassword,
      email_confirm: true,
    });

    if (error) {
      console.error('Error creating user:', error);
      return;
    }

    console.log('Admin user created:', data.user.id);

    const { error: insertError } = await supabase
      .from('admin_users')
      .insert([
        {
          id: data.user.id,
          email: adminEmail,
        },
      ]);

    if (insertError) {
      console.error('Error adding admin role:', insertError);
      return;
    }

    console.log('\nAdmin setup complete!');
    console.log(`Email: ${adminEmail}`);
    console.log(`Password: ${adminPassword}`);
  } catch (error) {
    console.error('Setup failed:', error);
  }
}

setupAdmin();
