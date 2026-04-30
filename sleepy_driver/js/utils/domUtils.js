/**
 * DOM Utility Functions
 * Helper functions for DOM manipulation
 */

const DOMUtils = {
    /**
     * Get element by ID
     * @param {string} id - Element ID
     * @returns {HTMLElement} The element
     */
    getById(id) {
        return document.getElementById(id);
    },

    /**
     * Query selector wrapper
     * @param {string} selector - CSS selector
     * @returns {HTMLElement} The element
     */
    query(selector) {
        return document.querySelector(selector);
    },

    /**
     * Set element text content
     * @param {string} id - Element ID
     * @param {string} text - Text content
     */
    setText(id, text) {
        const element = this.getById(id);
        if (element) {
            element.textContent = text;
        }
    },

    /**
     * Add CSS class to element
     * @param {string} id - Element ID
     * @param {string} className - Class name
     */
    addClass(id, className) {
        const element = this.getById(id);
        if (element) {
            element.classList.add(className);
        }
    },

    /**
     * Remove CSS class from element
     * @param {string} id - Element ID
     * @param {string} className - Class name
     */
    removeClass(id, className) {
        const element = this.getById(id);
        if (element) {
            element.classList.remove(className);
        }
    },

    /**
     * Toggle CSS class
     * @param {string} id - Element ID
     * @param {string} className - Class name
     * @param {boolean} force - Force state
     */
    toggleClass(id, className, force) {
        const element = this.getById(id);
        if (element) {
            element.classList.toggle(className, force);
        }
    },

    /**
     * Show/hide element using 'active' class
     * @param {string} id - Element ID
     * @param {boolean} visible - Show if true
     */
    setVisible(id, visible) {
        const element = this.getById(id);
        if (element) {
            if (visible) {
                element.classList.add("active");
            } else {
                element.classList.remove("active");
            }
        }
    }
};
