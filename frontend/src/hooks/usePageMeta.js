import { useEffect } from "react";

export const usePageMeta = ({ title, description }) => {
  useEffect(() => {
    document.title = title;
    let tag = document.querySelector('meta[name="description"]');
    if (!tag) {
      tag = document.createElement("meta");
      tag.name = "description";
      document.head.appendChild(tag);
    }
    tag.setAttribute("content", description);
  }, [title, description]);
};
