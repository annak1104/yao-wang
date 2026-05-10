"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Edit, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { type DefaultValues, type FieldValues, type Path, type Resolver, useForm } from "react-hook-form";
import type { z } from "zod";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Field<TValues extends FieldValues> = {
  name: Path<TValues>;
  label: string;
  type?: "text" | "date" | "textarea" | "url";
};

type EntityDialogProps<TValues extends FieldValues> = {
  title: string;
  description: string;
  schema: z.ZodType<TValues>;
  fields: Field<TValues>[];
  initialValues?: DefaultValues<TValues>;
  onSubmit: (values: TValues) => void;
};

export function EntityDialog<TValues extends FieldValues>({
  title,
  description,
  schema,
  fields,
  initialValues,
  onSubmit
}: EntityDialogProps<TValues>) {
  const [open, setOpen] = useState(false);
  const form = useForm<TValues>({
    resolver: (zodResolver as unknown as (schema: z.ZodType<TValues>) => Resolver<TValues>)(schema),
    defaultValues: (initialValues ?? {}) as DefaultValues<TValues>
  });

  useEffect(() => {
    form.reset((initialValues ?? {}) as DefaultValues<TValues>);
  }, [form, initialValues]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant={initialValues ? "outline" : "default"} size={initialValues ? "sm" : "default"}>
          {initialValues ? <Edit className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {initialValues ? "Редагувати" : "Додати"}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <form
          className="grid gap-4"
          onSubmit={form.handleSubmit((values) => {
            onSubmit(values);
            form.reset((initialValues ?? {}) as DefaultValues<TValues>);
            setOpen(false);
          })}
        >
          {fields.map((field) => {
            const error = form.formState.errors[field.name]?.message as string | undefined;
            return (
              <div key={field.name} className="grid gap-2">
                <Label htmlFor={field.name}>{field.label}</Label>
                {field.type === "textarea" ? (
                  <Textarea id={field.name} {...form.register(field.name)} />
                ) : (
                  <Input id={field.name} type={field.type ?? "text"} {...form.register(field.name)} />
                )}
                {error ? <p className="text-sm text-destructive">{error}</p> : null}
              </div>
            );
          })}
          <Button type="submit">Зберегти</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
