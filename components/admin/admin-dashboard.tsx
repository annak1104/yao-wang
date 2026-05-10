"use client";

import { CalendarDays, Inbox, LayoutDashboard, Leaf, Newspaper, Stethoscope, Trash2, Users } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { EntityDialog } from "@/components/admin/entity-dialog";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from "@/components/ui/toaster";
import { doctorSchema, promotionSchema, serviceSchema } from "@/lib/schemas";
import { useYaoWangStore } from "@/lib/store";

type AdminTab = "services" | "doctors" | "promotions" | "contacts";

const tabs: { id: AdminTab; icon: typeof Leaf }[] = [
  { id: "services", icon: Leaf },
  { id: "doctors", icon: Users },
  { id: "promotions", icon: Newspaper },
  { id: "contacts", icon: Inbox }
];

const tabLabels: Record<AdminTab, string> = {
  services: "Послуги",
  doctors: "Лікарі",
  promotions: "Акції",
  contacts: "Заявки"
};

type DeleteTarget = {
  title: string;
  description: string;
  onConfirm: () => void;
};

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<AdminTab>("services");
  const {
    services,
    doctors,
    promotions,
    contacts,
    addService,
    updateService,
    deleteService,
    addDoctor,
    updateDoctor,
    deleteDoctor,
    addPromotion,
    updatePromotion,
    deletePromotion
  } = useYaoWangStore();
  const { toast } = useToast();
  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget | null>(null);

  const metrics = useMemo(
    () => [
      { label: "Послуги", value: services.length, icon: Stethoscope },
      { label: "Лікарі", value: doctors.length, icon: Users },
      { label: "Акції", value: promotions.length, icon: CalendarDays },
      { label: "Заявки", value: contacts.length, icon: Inbox }
    ],
    [services.length, doctors.length, promotions.length, contacts.length]
  );

  function confirmDelete() {
    deleteTarget?.onConfirm();
    setDeleteTarget(null);
  }

  function requestDelete(deleteTarget: DeleteTarget) {
    setDeleteTarget(deleteTarget);
  }

  return (
    <main className="min-h-screen bg-rice text-ink dark:bg-background dark:text-foreground">
      <div className="grid min-h-screen md:grid-cols-[260px_1fr]">
        <aside className="border-b bg-pine text-cream md:border-b-0 md:border-r">
          <div className="flex h-16 items-center justify-between px-5">
            <div className="flex items-center gap-3">
              <LayoutDashboard className="h-5 w-5 text-gold" />
              <span className="font-serif text-2xl font-semibold">Yao Wang</span>
            </div>
          </div>
          <nav className="flex gap-2 overflow-x-auto p-3 md:grid md:overflow-visible" aria-label="Навігація адмінпанелі">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex min-w-fit items-center gap-3 rounded-md px-3 py-2 text-left text-sm transition ${
                    activeTab === tab.id ? "bg-cream text-pine" : "text-cream/75 hover:bg-cream/10 hover:text-cream"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tabLabels[tab.id]}
                </button>
              );
            })}
          </nav>
        </aside>

        <section className="min-w-0">
          <header className="flex h-16 items-center justify-between border-b bg-card/80 px-4 backdrop-blur md:px-8">
            <div>
              <p className="text-sm text-muted-foreground">Клієнтська панель</p>
              <h1 className="font-serif text-2xl font-semibold text-pine dark:text-cream">Адмінпанель</h1>
            </div>
            <div className="flex items-center gap-2">
              <Button asChild variant="outline">
                <Link href="/">Переглянути сайт</Link>
              </Button>
              <ThemeToggle />
            </div>
          </header>

          <div className="grid gap-6 p-4 md:p-8">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {metrics.map((metric) => {
                const Icon = metric.icon;
                return (
                  <Card key={metric.label} className="shadow-soft">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="font-sans text-sm font-medium">{metric.label}</CardTitle>
                      <Icon className="h-4 w-4 text-gold" />
                    </CardHeader>
                    <CardContent>
                      <p className="font-serif text-4xl font-semibold text-pine dark:text-cream">{metric.value}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {activeTab === "services" ? (
              <Card className="shadow-soft">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Керування послугами</CardTitle>
                  <EntityDialog
                    title="Додати послугу"
                    description="Створіть терапію, яка відображатиметься на головній сторінці."
                    schema={serviceSchema}
                    fields={[
                      { name: "title", label: "Назва" },
                      { name: "description", label: "Опис", type: "textarea" },
                      { name: "price", label: "Ціна" }
                    ]}
                    onSubmit={(values) => {
                      addService(values);
                      toast({ title: "Послугу додано" });
                    }}
                  />
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Назва</TableHead>
                        <TableHead>Опис</TableHead>
                        <TableHead>Ціна</TableHead>
                        <TableHead className="text-right">Дії</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {services.map((service) => (
                        <TableRow key={service.id}>
                          <TableCell className="font-medium">{service.title}</TableCell>
                          <TableCell>{service.description}</TableCell>
                          <TableCell>{service.price}</TableCell>
                          <TableCell className="flex justify-end gap-2">
                            <EntityDialog
                              title="Редагувати послугу"
                              description="Оновіть деталі терапії."
                              schema={serviceSchema}
                              fields={[
                                { name: "title", label: "Назва" },
                                { name: "description", label: "Опис", type: "textarea" },
                                { name: "price", label: "Ціна" }
                              ]}
                              initialValues={service}
                              onSubmit={(values) => updateService(service.id, values)}
                            />
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() =>
                                requestDelete({
                                  title: "Видалити послугу?",
                                  description: `Ви впевнені, що хочете видалити "${service.title}"?`,
                                  onConfirm: () => deleteService(service.id)
                                })
                              }
                            >
                              <Trash2 className="h-4 w-4" />
                              Видалити
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            ) : null}

            {activeTab === "doctors" ? (
              <Card className="shadow-soft">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Керування лікарями</CardTitle>
                  <EntityDialog
                    title="Додати лікаря"
                    description="Створіть профіль фахівця."
                    schema={doctorSchema}
                    fields={[
                      { name: "name", label: "Ім'я" },
                      { name: "specialization", label: "Спеціалізація" },
                      { name: "experience", label: "Досвід" },
                      { name: "photo", label: "URL фото", type: "url" }
                    ]}
                    onSubmit={(values) => addDoctor(values)}
                  />
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Ім'я</TableHead>
                        <TableHead>Спеціалізація</TableHead>
                        <TableHead>Досвід</TableHead>
                        <TableHead className="text-right">Дії</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {doctors.map((doctor) => (
                        <TableRow key={doctor.id}>
                          <TableCell className="font-medium">{doctor.name}</TableCell>
                          <TableCell>{doctor.specialization}</TableCell>
                          <TableCell>{doctor.experience}</TableCell>
                          <TableCell className="flex justify-end gap-2">
                            <EntityDialog
                              title="Редагувати лікаря"
                              description="Оновіть профіль фахівця."
                              schema={doctorSchema}
                              fields={[
                                { name: "name", label: "Ім'я" },
                                { name: "specialization", label: "Спеціалізація" },
                                { name: "experience", label: "Досвід" },
                                { name: "photo", label: "URL фото", type: "url" }
                              ]}
                              initialValues={doctor}
                              onSubmit={(values) => updateDoctor(doctor.id, values)}
                            />
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() =>
                                requestDelete({
                                  title: "Видалити лікаря?",
                                  description: `Ви впевнені, що хочете видалити "${doctor.name}"?`,
                                  onConfirm: () => deleteDoctor(doctor.id)
                                })
                              }
                            >
                              <Trash2 className="h-4 w-4" />
                              Видалити
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            ) : null}

            {activeTab === "promotions" ? (
              <Card className="shadow-soft">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Керування акціями</CardTitle>
                  <EntityDialog
                    title="Додати акцію"
                    description="Опублікуйте новину або спеціальну пропозицію."
                    schema={promotionSchema}
                    fields={[
                      { name: "title", label: "Назва" },
                      { name: "description", label: "Опис", type: "textarea" },
                      { name: "date", label: "Дата", type: "date" }
                    ]}
                    onSubmit={(values) => addPromotion(values)}
                  />
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Назва</TableHead>
                        <TableHead>Опис</TableHead>
                        <TableHead>Дата</TableHead>
                        <TableHead className="text-right">Дії</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {promotions.map((promotion) => (
                        <TableRow key={promotion.id}>
                          <TableCell className="font-medium">{promotion.title}</TableCell>
                          <TableCell>{promotion.description}</TableCell>
                          <TableCell>{promotion.date}</TableCell>
                          <TableCell className="flex justify-end gap-2">
                            <EntityDialog
                              title="Редагувати акцію"
                              description="Оновіть опубліковану пропозицію."
                              schema={promotionSchema}
                              fields={[
                                { name: "title", label: "Назва" },
                                { name: "description", label: "Опис", type: "textarea" },
                                { name: "date", label: "Дата", type: "date" }
                              ]}
                              initialValues={promotion}
                              onSubmit={(values) => updatePromotion(promotion.id, values)}
                            />
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() =>
                                requestDelete({
                                  title: "Видалити акцію?",
                                  description: `Ви впевнені, що хочете видалити "${promotion.title}"?`,
                                  onConfirm: () => deletePromotion(promotion.id)
                                })
                              }
                            >
                              <Trash2 className="h-4 w-4" />
                              Видалити
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            ) : null}

            {activeTab === "contacts" ? (
              <Card className="shadow-soft">
                <CardHeader>
                  <CardTitle>Заявки з форми</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Ім'я</TableHead>
                        <TableHead>Телефон</TableHead>
                        <TableHead>Повідомлення</TableHead>
                        <TableHead>Створено</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {contacts.length ? contacts.map((contact) => (
                        <TableRow key={contact.id}>
                          <TableCell className="font-medium">{contact.name}</TableCell>
                          <TableCell>{contact.phone}</TableCell>
                          <TableCell>{contact.message}</TableCell>
                          <TableCell>{new Date(contact.createdAt).toLocaleString("uk-UA")}</TableCell>
                        </TableRow>
                      )) : (
                        <TableRow>
                          <TableCell colSpan={4} className="py-10 text-center text-muted-foreground">Заявок поки немає.</TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            ) : null}
          </div>
        </section>
      </div>
      <Dialog open={!!deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{deleteTarget?.title}</DialogTitle>
            <DialogDescription>{deleteTarget?.description}</DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => setDeleteTarget(null)}>
              Скасувати
            </Button>
            <Button type="button" variant="destructive" onClick={confirmDelete}>
              Видалити
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </main>
  );
}
