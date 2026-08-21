import React from "react";

type PageProps = {
  /** Shown in the panel header; never written to the host page's title. */
  title: string;
} & (
  | {
      page: React.ComponentType;
      children?: never;
    }
  | {
      page?: never;
      children: React.ReactNode;
    }
);

export default function Page({ title, page, children }: PageProps) {
  return (
    <>
      <h1 className="x:sr-only">{title}</h1>
      {page ? React.createElement(page) : children}
    </>
  );
}
