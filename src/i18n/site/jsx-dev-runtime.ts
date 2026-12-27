import type { ElementType, Key } from "react";
import * as React from "react/jsx-dev-runtime";
import { translating } from "./jsx-runtime";

export const Fragment = React.Fragment;

type Debug = [isStatic: boolean, source?: React.JSXSource, self?: unknown];

/** Development builds pass three more arguments (static children, source, self) to React. */
export const jsxDEV = (type: ElementType, props: Record<string, unknown>, key: Key | undefined, ...debug: Debug) =>
  translating((t, p, k) => React.jsxDEV(t, p, k, ...debug))(type, props, key);
