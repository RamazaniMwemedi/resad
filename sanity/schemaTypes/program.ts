import { DocumentTextIcon } from "@sanity/icons";
import { defineArrayMember, defineField, defineType } from "sanity";

export const programType = defineType({
  name: "program",
  title: "Program",
  type: "document",
  icon: DocumentTextIcon,
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "shortDescription",
      title: "Short Description",
      type: "text",
      description: "One or two sentence summary",
      rows: 3,
    }),
    defineField({
      name: "body",
      title: "Full Description",
      type: "blockContent",
    }),
    defineField({
      name: "heroImage",
      title: "Image / Banner",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", type: "string", title: "Alt text" })],
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "string",
    }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      options: {
        list: [
          { title: "Active", value: "active" },
          { title: "Paused", value: "paused" },
          { title: "Completed", value: "completed" },
          { title: "Archived", value: "archived" },
        ],
      },
      initialValue: "active",
    }),
    defineField({ name: "startDate", title: "Start date", type: "date" }),
    defineField({ name: "endDate", title: "End date", type: "date" }),
    defineField({
      name: "impact",
      title: "Impact / Outcomes",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "label", title: "Label", type: "string" }),
            defineField({ name: "value", title: "Value", type: "number" }),
            defineField({
              name: "isPercent",
              title: "Is percent",
              type: "boolean",
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: "gallery",
      title: "Gallery",
      type: "array",
      of: [
        defineArrayMember({
          type: "image",
          fields: [
            defineField({ name: "alt", title: "Alt text", type: "string" }),
          ],
        }),
        defineArrayMember({ type: "file" }),
      ],
    }),
    defineField({
      name: "partners",
      title: "Partners",
      type: "array",
      of: [
        defineArrayMember({
          type: "reference",
          to: [{ type: "organization" }],
        }),
      ],
    }),
    defineField({
      name: "managers",
      title: "Managers / Contacts",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "author" }] })],
    }),
    defineField({
      name: "documents",
      title: "Documents",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "title", title: "Title", type: "string" }),
            defineField({ name: "file", title: "File", type: "file" }),
            defineField({ name: "url", title: "External URL", type: "url" }),
          ],
        }),
      ],
    }),
    defineField({
      name: "cta",
      title: "Call to action",
      type: "object",
      fields: [
        defineField({ name: "label", title: "Label", type: "string" }),
        defineField({ name: "internal", title: "Internal slug", type: "slug" }),
        defineField({ name: "url", title: "External URL", type: "url" }),
      ],
    }),
    defineField({
      name: "featured",
      title: "Featured",
      type: "boolean",
      initialValue: false,
    }),
    defineField({ name: "order", title: "Order / Priority", type: "number" }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "object",
      fields: [
        defineField({ name: "metaTitle", title: "Meta title", type: "string" }),
        defineField({
          name: "metaDescription",
          title: "Meta description",
          type: "text",
        }),
        defineField({ name: "metaImage", title: "Meta image", type: "image" }),
      ],
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "shortDescription",
      media: "heroImage",
      status: "status",
    },
    prepare(selection) {
      const { title, subtitle, media, status } = selection as any;
      return {
        title,
        subtitle:
          `${subtitle ? `${subtitle} ` : ""}${status ? `— ${status}` : ""}`.trim(),
        media,
      };
    },
  },
});

export default programType;
