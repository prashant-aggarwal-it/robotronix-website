"use client";
import { useState, type FormEvent } from "react";
import type { Kit } from "@/data/products";
import { site } from "@/data/site";
import s from "./shop.module.css";

export function Order({ kit }: { kit: Kit }) {
  const [qty, setQty] = useState("1");
  const [delivery, setDelivery] = useState(false);
  const [draft, setDraft] = useState("");
  const total = kit.price && Number(qty) * kit.price;
  function prepare(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fields = new FormData(e.currentTarget);
    const value = (key: string) => String(fields.get(key) ?? "").trim();
    setDraft(
      [
        "Hello Robotronix! I would like to order the " + kit.name + ".",
        kit.choices && "Option: " + value("option"),
        "Quantity: " + qty,
        total && "Subtotal: ₹" + total,
        "Delivery PIN: " + value("pin"),
        delivery && "Name: " + value("customer"),
        delivery && "Mobile: " + value("mobile"),
        delivery &&
          "Address: " +
            value("address") +
            ", " +
            value("city") +
            ", " +
            value("state"),
        "Please confirm availability, total including delivery and payment details.",
      ]
        .filter(Boolean)
        .join("\n"),
    );
  }
  return (
    <section id="order" className={s.order}>
      <div>
        <small>ORDER REQUEST</small>
        <h2>{kit.name}</h2>
        <p>
          We’ll confirm stock, delivery charges and the final amount on WhatsApp
          before payment.
        </p>
        <p>You can share your full address later in the chat.</p>
      </div>
      <form onSubmit={prepare} onChange={() => setDraft("")}>
        {kit.choices && (
          <label>
            Kit option
            <select name="option">
              {kit.choices.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
        )}
        <div className={s.row}>
          <label>
            Quantity
            <input
              type="number"
              value={qty}
              required
              min="1"
              max="999"
              onChange={(e) => setQty(e.target.value)}
            />
          </label>
          <label>
            Delivery PIN
            <input
              name="pin"
              autoComplete="postal-code"
              inputMode="numeric"
              pattern="[1-9][0-9]{5}"
              maxLength={6}
              required
              placeholder="6 digits"
            />
          </label>
        </div>
        {!!total && <strong>Subtotal ₹{total.toLocaleString("en-IN")}</strong>}
        <label className={s.check}>
          <input
            type="checkbox"
            checked={delivery}
            onChange={(e) => setDelivery(e.target.checked)}
          />
          Include delivery address now
        </label>
        {delivery && (
          <>
            <label>
              Full name
              <input
                name="customer"
                autoComplete="name"
                required
                pattern=".*\S.*"
                maxLength={70}
              />
            </label>
            <label>
              Mobile number
              <input
                name="mobile"
                autoComplete="tel-national"
                inputMode="tel"
                required
                pattern="[6-9][0-9]{9}"
                placeholder="10 digits"
              />
            </label>
            <label>
              House, street and locality
              <input
                name="address"
                autoComplete="street-address"
                required
                pattern=".*\S.*"
                maxLength={180}
              />
            </label>
            <div className={s.row}>
              <label>
                City
                <input
                  name="city"
                  autoComplete="address-level2"
                  required
                  pattern=".*\S.*"
                  maxLength={55}
                />
              </label>
              <label>
                State
                <input
                  name="state"
                  autoComplete="address-level1"
                  required
                  pattern=".*\S.*"
                  maxLength={55}
                />
              </label>
            </div>
          </>
        )}
        {!draft ? (
          <button className={s.primary}>Review request →</button>
        ) : (
          <div aria-live="polite">
            <p className={s.draft}>{draft}</p>
            <a
              className={s.primary}
              href={site.whatsappHref + "?text=" + encodeURIComponent(draft)}
              target="_blank"
              rel="noreferrer"
            >
              Continue to WhatsApp ↗
            </a>
          </div>
        )}
        <p className={s.notice}>
          This site doesn’t save your order. Continuing opens WhatsApp with
          these details in the link. Press Send there to reach Robotronix.
        </p>
      </form>
    </section>
  );
}
