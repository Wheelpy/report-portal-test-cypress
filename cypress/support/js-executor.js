export const jsExecutor = {
  dragAndDrop(sourceSelector, targetSelector) {
    cy.get(sourceSelector).then(($source) => {
      cy.get(targetSelector).then(($target) => {
        const sourceRect = $source[0].getBoundingClientRect();
        const targetRect = $target[0].getBoundingClientRect();

        $source[0].dispatchEvent(
          new MouseEvent("mousedown", {
            clientX: sourceRect.left,
            clientY: sourceRect.top,
          })
        );

        $target[0].dispatchEvent(
          new MouseEvent("mousemove", {
            clientX: targetRect.left,
            clientY: targetRect.top,
          })
        );

        $target[0].dispatchEvent(new MouseEvent("mouseup"));
      });
    });
  },

  resizeElement(selector, width, height) {
    cy.get(selector).then(($el) => {
      const originalStyle = $el[0].style.cssText;

      $el[0].style.width = `${width}px`;
      $el[0].style.height = `${height}px`;

      if (typeof Event === "function") {
        $el[0].dispatchEvent(new Event("resize"));
      }

      return cy.wrap({ element: $el, originalStyle });
    });
  },

  scrollToElement(selector, options = {}) {
    const defaults = {
      behavior: "auto",
      block: "center",
      inline: "center",
    };

    const scrollOptions = { ...defaults, ...options };

    cy.get(selector).then(($el) => {
      $el[0].scrollIntoView(scrollOptions);
    });

    cy.wait(300);
  },

  isElementInViewport(selector) {
    return cy.get(selector).then(($el) => {
      const rect = $el[0].getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const windowWidth = window.innerWidth;

      const isVisible =
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= windowHeight &&
        rect.right <= windowWidth;

      return cy.wrap(isVisible);
    });
  },

  jsClick(selector, options = {}) {
    cy.get(selector).then(($el) => {
      $el[0].dispatchEvent(
        new MouseEvent("click", {
          view: window,
          bubbles: true,
          cancelable: true,
          ...options,
        })
      );
    });
  },

  hover(selector) {
    cy.get(selector).then(($el) => {
      $el[0].dispatchEvent(new MouseEvent("mouseover", { bubbles: true }));
      $el[0].dispatchEvent(new MouseEvent("mouseenter", { bubbles: true }));
      $el[0].dispatchEvent(new MouseEvent("mousemove", { bubbles: true }));
    });

    cy.wait(200);
  },
};
