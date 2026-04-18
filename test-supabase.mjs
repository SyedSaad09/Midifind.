import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://bqexzqpowjuiteefopov.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJxZXh6cXBvd2p1aXRlZWZvcG92Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ1NTg0MDgsImV4cCI6MjA5MDEzNDQwOH0.FASSABoXiPysDHBVzcPUTOZVMwDVRG2a5JoW2UsaaEA';
const supabase = createClient(supabaseUrl, supabaseKey);

async function test() {
  console.log('Testing Supabase DB...');
  const { data, error } = await supabase.from('hospitals').select('*, bed_availability(*)');
  if (error) {
    console.error('Error fetching:', error);
  } else {
    console.log('Fetch success! Data length:', data.length);
    if (data.length > 0) {
      console.log('First hospital:', data[0].name);
      
      console.log('Testing update...');
      const firstBed = data[0].bed_availability[0];
      if (firstBed) {
        const { error: updateError } = await supabase
          .from('bed_availability')
          .update({ available_beds: firstBed.available_beds })
          .eq('id', firstBed.id);
        if (updateError) {
          console.error('Update error:', updateError);
        } else {
          console.log('Update success!');
        }
      }
    } else {
      console.log('No data returned. Maybe RLS blocked it or table is empty.');
    }
  }
}

test();
