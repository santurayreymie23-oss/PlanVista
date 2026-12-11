import type { Metadata } from "next";
import { Mail, MessageSquare, Users } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ContactForm } from "@/components/marketing/contact-form";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Reach out to the PlanVista team for event planner partnerships, studio inquiries, or product questions.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ subject?: string }>;
}) {
  const { subject } = await searchParams;

  return (
    <section className="py-16 sm:py-24">
      <Container>
        <SectionHeader
          eyebrow="Get in Touch"
          title="Contact the PlanVista Team"
          description="Have questions about PlanVista, MirrorAR, or studio partnerships? Send us a message and we will get back to you."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="flex flex-col gap-4 lg:col-span-5">
            <Card>
              <CardHeader>
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-stone text-bronze-dark">
                  <Mail className="h-5 w-5" />
                </div>
                <CardTitle className="text-xl">General &amp; Product Inquiries</CardTitle>
                <CardDescription>
                  Questions about creating an account, proposed plans, or upcoming
                  MirrorAR capabilities.
                </CardDescription>
                <div className="mt-3 space-y-1.5 text-sm text-obsidian">
                  <p>
                    Email:{" "}
                    <a
                      href="mailto:planvista.3@gmail.com"
                      className="font-medium underline underline-offset-2 hover:text-bronze-dark"
                    >
                      planvista.3@gmail.com
                    </a>
                  </p>
                  <p>
                    Phone:{" "}
                    <a
                      href="tel:09676922285"
                      className="font-medium underline underline-offset-2 hover:text-bronze-dark"
                    >
                      09676922285
                    </a>
                  </p>
                  <p>
                    Facebook:{" "}
                    <a
                      href="https://www.facebook.com/profile.php?id=61597399801757"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium underline underline-offset-2 hover:text-bronze-dark"
                    >
                      PlanVista on Facebook
                    </a>
                  </p>
                </div>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-stone text-bronze-dark">
                  <Users className="h-5 w-5" />
                </div>
                <CardTitle className="text-xl">Planners &amp; Venue Partners</CardTitle>
                <CardDescription>
                  Interested in collaborating with PlanVista for your planning
                  studio or event venue? Let us know how you work.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-stone text-bronze-dark">
                  <MessageSquare className="h-5 w-5" />
                </div>
                <CardTitle className="text-xl">Early Feedback</CardTitle>
                <CardDescription>
                  We actively listen to event planners and hosts to shape what we
                  build next.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>

          <div className="lg:col-span-7">
            <ContactForm initialSubject={subject ?? ""} />
          </div>
        </div>
      </Container>
    </section>
  );
}
