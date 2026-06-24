"use client";

import { useMutation, useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { GuestbookForm } from "./GuestbookForm";
import { GuestbookWall } from "./GuestbookWall";

const convexAvailable = Boolean(process.env.NEXT_PUBLIC_CONVEX_URL);

export function GuestbookExperience() {
  if (!convexAvailable) {
    return (
      <>
        <GuestbookForm
          offline
          onSubmit={async () => {
            throw new Error(
              "Guestbook is not connected. Set NEXT_PUBLIC_CONVEX_URL and run convex dev.",
            );
          }}
        />
        <section aria-labelledby="guestbook-wall-heading" className="mt-16">
          <div className="mb-8">
            <p className="text-caption mb-2 text-orange-burn">The wall</p>
            <h2
              id="guestbook-wall-heading"
              className="font-display text-2xl tracking-wide text-ink"
            >
              Notes from visitors
            </h2>
          </div>
          <GuestbookWall convexAvailable={false} />
        </section>
      </>
    );
  }

  return <GuestbookConnected />;
}

function GuestbookConnected() {
  const submit = useMutation(api.guestbook.submit);
  const entries = useQuery(api.guestbook.list);

  return (
    <>
      <GuestbookForm
        onSubmit={async (data) => {
          await submit(data);
        }}
      />
      <section aria-labelledby="guestbook-wall-heading" className="mt-16">
        <div className="mb-8">
          <p className="text-caption mb-2 text-orange-burn">The wall</p>
          <h2
            id="guestbook-wall-heading"
            className="font-display text-2xl tracking-wide text-ink"
          >
            Notes from visitors
          </h2>
        </div>
        <GuestbookWall convexAvailable entries={entries} />
      </section>
    </>
  );
}
