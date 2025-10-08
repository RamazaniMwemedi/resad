import { DocumentTextIcon } from "@sanity/icons";
import { defineArrayMember, defineField, defineType } from "sanity";

export const publicationType = defineType({
  name: "publication",
  title: "Publication",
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
      name: "authors",
      title: "Authors",
      type: "array",
      of: [
        defineArrayMember({
          type: "reference",
          to: [{ type: "author" }],
        }),
        defineArrayMember({
          type: "object",
          name: "authorInline",
          title: "Inline author",
          fields: [
            defineField({
              name: "name",
              type: "string",
              title: "Name",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "affiliation",
              type: "string",
              title: "Affiliation",
            }),
          ],
          preview: {
            select: { title: "name", subtitle: "affiliation" },
          },
        }),
      ],
      description: "References to author documents or inline author objects",
    }),
    defineField({
      name: "year",
      title: "Year",
      type: "string",
      description: "Publication year (string to allow ranges or 'n.d.')",
    }),
    defineField({
      name: "publishedAt",
      title: "Published at",
      type: "datetime",
    }),
    defineField({
      name: "publisher",
      title: "Publisher",
      type: "string",
      description:
        "Organization or publisher name (e.g., Refugee Studies Centre)",
    }),
    defineField({
      name: "excerpt",
      title: "Short description",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "mainImage",
      title: "Cover image",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", type: "string", title: "Alt text" })],
    }),
    defineField({
      name: "pdf",
      title: "PDF file",
      type: "file",
      description: "Upload the publication PDF so it can be linked on the site",
    }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      options: {
        list: [
          { title: "PDft", value: "PDft" },
          { title: "Published", value: "Published" },
          { title: "Archived", value: "Archived" },
        ],
      },
      initialValue: "PDft",
    }),
    defineField({
      name: "categories",
      title: "Categories",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: { type: "category" } })],
    }),
    defineField({
      name: "body",
      title: "Body",
      type: "blockContent",
    }),
  ],
  preview: {
    select: {
      title: "title",
      // try referenced author first, then inline author
      authorRef: "authors.0->name",
      authorInline: "authors.0.name",
      publisher: "publisher",
      media: "mainImage",
      status: "status",
    },
    prepare(selection) {
      const { authorRef, authorInline, status, publisher } = selection as any;
      const author = authorRef || authorInline;
      const pub = publisher ? ` — ${publisher}` : "";
      return {
        ...selection,
        subtitle: `${author ? `by ${author}` : ""} ${status ? `— ${status}` : ""}${pub}`,
      };
    },
  },
});
