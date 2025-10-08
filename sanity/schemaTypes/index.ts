import { type SchemaTypeDefinition } from "sanity";

import { blockContentType } from "./blockContentType";
import { categoryType } from "./categoryType";
import { postType } from "./postType";
import { authorType } from "./authorType";
import { publicationType } from "./publication";
import { programType } from "./program";
import { organization } from "./organization";
import { impactType } from "./impact";
import { teamMemberType } from "./teamMember";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    blockContentType,
    categoryType,
    postType,
    authorType,
    publicationType,
    programType,
    teamMemberType,
    organization,
    impactType,
  ],
};
