"use client";

import { ArrowRight, Minus, Plus, RotateCcw } from "lucide-react";
import { useState } from "react";
import styles from "./page.module.css";

const initialPrice = 550;
const step = 25;
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const price = (cents: number) => usd.format(cents / 100);

// Prices are local to this page. Nothing here connects to a café or owner account.
export function MenuDemo() {
  const [draft, setDraft] = useState(initialPrice);
  const [guest, setGuest] = useState(initialPrice);
  const [message, setMessage] = useState("");

  function adjust(amount: number) {
    setDraft(draft + amount);
    setMessage("");
  }

  return (
    <div className={styles.demo}>
      <div className={styles.guest}>
        Guest view
        <p>Latte <span aria-hidden="true" /> <strong>{price(guest)}</strong></p>
      </div>
      <fieldset>
        <legend>Sample price</legend>
        <div className={styles.stepper}>
          <button type="button" aria-label="Decrease price by 25 cents"
            disabled={draft <= step} onClick={() => adjust(-step)}>
            <Minus aria-hidden="true" />
          </button>
          <output aria-label="Sample latte price">{price(draft)}</output>
          <button type="button" aria-label="Increase price by 25 cents"
            disabled={draft >= 2000} onClick={() => adjust(step)}>
            <Plus aria-hidden="true" />
          </button>
        </div>
      </fieldset>
      <button type="button" className={styles.primary} onClick={() => {
        setGuest(draft);
        setMessage(guest === draft ? "Use + or − to change the price." : `Guests now see ${price(draft)}.`);
      }}>
        Update demo <ArrowRight aria-hidden="true" />
      </button>
      <div className={styles.feedback}>
        <p role="status">{message || "Only this preview changes."}</p>
        <button type="button" onClick={() => {
          setDraft(initialPrice);
          setGuest(initialPrice);
          setMessage(`Reset to ${price(initialPrice)}.`);
        }}>
          <RotateCcw size={16} aria-hidden="true" /> Reset
        </button>
      </div>
    </div>
  );
}
