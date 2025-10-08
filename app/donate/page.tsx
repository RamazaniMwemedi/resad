// We’ll import and render a client component that handles all state

import DonateContent from "@/components/components/donate/DonateConten";

// This server component simply delegates to the client component
export default function DonatePage() {
  return <DonateContent />;
}
