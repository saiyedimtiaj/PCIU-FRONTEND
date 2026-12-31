import React, { Suspense } from "react";

import Footer from "@/components/shared/footer";
import Topbar from "@/components/shared/Topbar";
import Navbar from "@/components/shared/Navbar";

import PopupContainer from "@/components/popup/PopupContainer";
import Chatbot from "@/components/chatbot/Chatbot";

import { getActivePopups } from "@/lib/api/popup";
import { getAdministrationContacts } from "@/lib/api/contacts";

// Independent popup data fetching
async function GlobalPopups() {
  const popups = await getActivePopups();

  return <PopupContainer popups={popups} />;
}

// Independent chatbot data fetching
async function GlobalChatbot() {
  const contactResult = await getAdministrationContacts();
  const contact = contactResult?.contacts?.[0];

  return (
    <Chatbot
      contact={
        contact
          ? {
              address: contact.address,
              phone: contact.phone,
              email: contact.email,
              availableHours: contact.availableHours,
            }
          : undefined
      }
    />
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <Topbar />

      <Navbar />

      {children}

      {/* Non-blocking Popup */}
      <Suspense fallback={null}>
        <GlobalPopups />
      </Suspense>

      {/* Non-blocking Chatbot */}
      <Suspense fallback={null}>
        <GlobalChatbot />
      </Suspense>

      <Footer />
    </div>
  );
}
