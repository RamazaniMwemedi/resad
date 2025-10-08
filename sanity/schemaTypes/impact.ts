import { defineField, defineType } from "sanity";

export const impactType = defineType({
  name: "impact",
  title: "Impact / Metric",
  type: "document",
  fields: [
    defineField({
      name: "label",
      title: "Label",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "value",
      title: "Value",
      type: "number",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "isPercent",
      title: "Is percent",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "order",
      title: "Order",
      type: "number",
      description: "Lower numbers show first",
      initialValue: 0,
    }),
  ],
  preview: {
    select: { title: "label", subtitle: "value" },
  },
});

export default impactType;
