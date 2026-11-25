export default function plopfile(plop) {
  plop.setGenerator("feature", {
    description: "Generate feature module",
    prompts: [
      {
        type: "input",
        name: "name",
        message: "Feature name?",
      },
    ],
    actions: [
      {
        type: "add",
        path: "src/app/{{kebabCase name}}/_components/ProductCard",
      },
      {
        type: "add",
        path: "src/app/{{kebabCase name}}/_hooks/useCreateCustomerAddress",
      },
      {
        type: "add",
        path: "src/app/{{kebabCase name}}/_actions/createCustomerAddress",
      },
      {
        type: "add",
        path: "src/app/{{kebabCase name}}/_services/post-customer-address-service",
      },
      {
        type: "add",
        path: "src/app/{{kebabCase name}}/_store/auth.store",
      },
      {
        type: "add",
        path: "src/app/{{kebabCase name}}/_types/customer-notification.types",
      },
      {
        type: "add",
        path: "src/app/{{kebabCase name}}/_data/customer-list",
      },
      {
        type: "add",
        path: "src/app/{{kebabCase name}}/_schema/schema.js",
      },
      {
        type: "add",
        path: "src/app/{{kebabCase name}}/page.jsx",
      },
    ],
  });
  plop.setGenerator("initial", {
    description: "Generate Utilities when Project Starts",
    prompts: [{ type: "input", name: "name", message: "init?" }],
    actions: [
      {
        type: "add",
        path: "src/app/components/ProductCard",
      },
      {
        type: "add",
        path: "src/app/hooks/useCreateCustomerAddress",
      },
      {
        type: "add",
        path: "src/app/actions/createCustomerAddress",
      },
      {
        type: "add",
        path: "src/app/services/post-customer-address-service",
      },
      {
        type: "add",
        path: "src/app/store/auth.store",
      },
      {
        type: "add",
        path: "src/app/types/customer-notification.types",
      },
      {
        type: "add",
        path: "src/app/data/customer-list",
      },
      {
        type: "add",
        path: "src/app/svg/svg-element",
      },
      {
        type: "add",
        path: "src/app/libs/axios.js",
      },
      {
        type: "add",
        path: "src/app/config/env.js",
      },
    ],
  });
  plop.setGenerator("component", {
    description: "Generate Component",
    prompts: [{ type: "input", name: "name", message: "Component name?" }],
    actions: [
      {
        type: "add",
        path: "src/app/components/{{kebabCase name}}/_partials/partials_{{kebabCase name}}.jsx",
      },
      {
        type: "add",
        path: "src/app/components/{{kebabCase name}}/_action/action_{{kebabCase name}}.jsx",
      },

      {
        type: "add",
        path: "src/app/components/{{kebabCase name}}/_data/data_{{kebabCase name}}.js",
      },
      {
        type: "add",
        path: "src/app/components/{{kebabCase name}}/_hooks/hooks_{{kebabCase name}}.jsx",
      },
      {
        type: "add",
        path: "src/app/components/{{kebabCase name}}/_services/services_{{kebabCase name}}.js",
      },
      {
        type: "add",
        path: "src/app/components/{{kebabCase name}}/_store/store_{{kebabCase name}}.js",
      },
      {
        type: "add",
        path: "src/app/components/{{kebabCase name}}/{{kebabCase name}}.jsx",
      },
    ],
  });
}
