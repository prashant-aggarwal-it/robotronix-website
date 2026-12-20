import Link from "next/link";
import Image from "next/image";
import { categories, type Kit, type collections } from "@/data/products";
import { site } from "@/data/site";
import { Robot } from "./Robot";
import { Order } from "./Order";
import s from "./shop.module.css";

const url = (slug: string) => "/products/" + slug;
const chat = (message: string) =>
  site.whatsappHref +
  "?text=" +
  encodeURIComponent("Hello Robotronix! " + message);
export function Catalogue({
  groups,
  single = false,
}: {
  groups: typeof collections;
  single?: boolean;
}) {
  return (
    <div className={s.page}>
      <div className={s.banner}>
        {single ? (
          <Link href="/products">← All products</Link>
        ) : (
          <small>ROBOTRONIX™ · STEM KITS</small>
        )}
        <h1>{single ? groups[0].name : "What will you build?"}</h1>
        <p>Explore hands-on projects for home and the classroom.</p>
      </div>
      {groups.map((group) => (
        <section key={group.slug}>
          {!single && (
            <h2>
              <Link href={url(group.slug)}>{group.name} →</Link>
            </h2>
          )}
          {group.items.map((kit) => (
            <article key={kit.slug} className={s.listing}>
              {kit.slug === "paper-circuit-kit" && (
                <Image
                  src="/products/project4.webp"
                  alt="Robot worksheet"
                  width={156}
                  height={220}
                />
              )}
              <div>
                <small>{group.name}</small>
                <h2>
                  <Link href={url(kit.slug)}>{kit.name}</Link>
                </h2>
                <p>{kit.intro}</p>
                <div className={s.actions}>
                  <Link className={s.primary} href={url(kit.slug)}>
                    Explore kit →
                  </Link>
                  <a href={chat("Please share pricing for " + kit.name)}>
                    Ask for price ↗
                  </a>
                </div>
              </div>
            </article>
          ))}
        </section>
      ))}
      <a
        className={s.secondary}
        href={chat("I need a bulk quote for classroom kits.")}
      >
        Request a school or academy quote ↗
      </a>
    </div>
  );
}

const projects = [
  [
    "Traffic light",
    "Which light means stop? Match the LEDs to the signals you see on the road.",
  ],
  [
    "Birthday card",
    "A hidden magnetic switch can light the candles. Where would you hide it?",
  ],
  [
    "Satellite & receiver",
    "Use a light to represent a signal arriving at the dish.",
  ],
  [
    "Humanoid robot",
    "Trace the circuit behind the robot to find out why its eyes glow.",
  ],
];
function PaperProjects() {
  return (
    <>
      <section id="projects">
        <small>PROJECT GALLERY</small>
        <h2>Four ideas to try on paper</h2>
        <p>
          Explore the front of each Robotronix activity sheet. The circuit goes
          on the back.
        </p>
        <div className={s.grid}>
          {projects.map(([title, body], i) => (
            <article key={title}>
              <div>
                <Image
                  src={`/products/project${i + 1}.webp`}
                  alt={title + " template"}
                  width={540}
                  height={763}
                />
              </div>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>
      <section className={s.steps}>
        <small>HOW IT WORKS</small>
        <h2>From a sketch to a working circuit</h2>
        <div>
          {[
            [
              "Design",
              "Choose a template and colour the front. Find the circles where the LEDs will shine.",
            ],
            [
              "Connect",
              "Trace the printed paths with conductive copper tape. Match the LED legs to the polarity marks.",
            ],
            [
              "Test",
              "Have an adult connect the battery. Close the switch. If the LED stays dark, look for a gap in the tape.",
            ],
          ].map(([title, copy], i) => (
            <div key={title}>
              <h3>
                0{i + 1} · {title}
              </h3>
              <p>{copy}</p>
            </div>
          ))}
        </div>
      </section>
      <section>
        <small>MATERIALS & SUPPORT</small>
        <h2>Before you start</h2>
        <p>
          These activities use paper templates, copper tape, LEDs and a power
          source. The birthday card also uses a magnet and reed switch. Ask us
          for the current pack list and quantities before ordering.
        </p>
        <p>
          <strong>Adult supervision required.</strong> Adults should handle coin
          cells and magnets. Keep them away from children. If a battery may have
          been swallowed, seek emergency medical care immediately.
        </p>
        <details>
          <summary>Does my child need to know coding?</summary>
          <p>
            No. Children follow a physical circuit and see how a switch controls
            a light.
          </p>
        </details>
        <details>
          <summary>How do I choose a project?</summary>
          <p>
            Start with the robot to explore a complete circuit. Try the birthday
            card to see how a magnet can activate a switch.
          </p>
        </details>
        <details>
          <summary>Can I order for a school or academy?</summary>
          <p>
            <a href={chat("Please quote for Paper Circuit Kits for my class.")}>
              Request a classroom quote ↗
            </a>{" "}
            with the grade, number of learners and delivery PIN.
          </p>
        </details>
        <details>
          <summary>How do I pay?</summary>
          <p>
            Review the request below and send it on WhatsApp. Our team will
            confirm your total and share payment and dispatch details in the
            chat.
          </p>
        </details>
      </section>
    </>
  );
}
export function KitDetail({ kit }: { kit: Kit }) {
  const paper = kit.slug === "paper-circuit-kit";
  return (
    <div className={s.page}>
      <nav aria-label="Breadcrumb">
        <Link href="/products">Products</Link> /{" "}
        <Link href={url(kit.category)}>{categories[kit.category]}</Link>
      </nav>
      <div className={s.hero}>
        <div>
          <small>ROBOTRONIX™ · {categories[kit.category]}</small>
          <h1>
            {paper ? (
              <>
                Paper
                <br />
                <em>Circuit Kit</em>
              </>
            ) : (
              kit.name
            )}
          </h1>
          <p>{kit.intro}</p>
          {kit.category === "building-kits" && (
            <p>
              Third-party compatible building kit. Confirm the component list
              and device requirements with our team.
            </p>
          )}
          <strong>
            {kit.price
              ? "₹" + kit.price.toLocaleString("en-IN")
              : "Ask for current price and delivery"}
          </strong>
          <div className={s.actions}>
            <a className={s.primary} href="#order">
              Request order →
            </a>
            <a
              href={chat(
                "Please share the price and box contents for " + kit.name + ".",
              )}
            >
              Ask on WhatsApp ↗
            </a>
          </div>
        </div>
        {paper ? (
          <Robot />
        ) : (
          <div className={s.lab}>
            <small>BUILD CHALLENGE</small>
            <h2>{kit.challenge}</h2>
          </div>
        )}
      </div>
      {kit.video && (
        <video controls preload="none" playsInline src={kit.video} />
      )}
      {paper && <PaperProjects />}
      {kit.review && (
        <blockquote>
          “{kit.review.quote}” — {kit.review.by}
        </blockquote>
      )}
      <Order kit={kit} />
    </div>
  );
}
