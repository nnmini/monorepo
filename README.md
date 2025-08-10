# What is MonoRepo

As per Wikipedia, a Monorepo ("mono" meaning 'single' and "repo" being short for 'repository') is a software development strategy in which the code for a number of projects is stored in the same repository. In other words, a Monorepo is a single repository that contains multiple packages or projects, often related or interdependent.

A related concept is a monolithic application, but whereas a monolith combines its sub-projects into one large project, a Monorepo may contain multiple independent projects.

---

# Monorepo vs Polyrepo

Below is a comparison of the structure of a Polyrepo and a Monorepo:

### Polyrepo (Multiple Repositories)
```
[ App 1 Repo ]
   ├── src/
   └── node_modules/ (React, etc.)

[ App 2 Repo ]
   ├── src/
   └── node_modules/ (React, etc.)
```

- Each application has its own repository.
- Dependencies (e.g., React) are installed separately for each repository.
- Sharing code between applications is more challenging.

---

### Monorepo (Workspaces + Hoisting)
```
[ Monorepo Root ]
   ├── apps/
   │    ├── app1/
   │    └── app2/
   ├── libs/
   │    ├── shared-lib1/
   │    └── shared-lib2/
   ├── package.json
   └── node_modules/ (React, etc. - Hoisted)
```

- All applications and libraries are stored in a single repository.
- Dependencies are hoisted to the root `node_modules/` for better efficiency.
- Code sharing is simplified using shared libraries in the `libs/` folder.

---


There are several generic solutions available to create and manage workspaces:
1. **Nx** - A powerful monorepo management tool with advanced features like dependency graph visualization and caching.
2. **Lerna** - A popular tool for managing JavaScript/TypeScript monorepos, focusing on versioning and publishing.
3. **Yarn Workspaces** - A lightweight solution for managing multiple packages with dependency hoisting.
4. **npm Workspaces** - A native solution for managing monorepos with npm (v7+).
5. **Bazel** - A scalable build and test tool for enterprise-level monorepos.
6. **Turborepo** - A high-performance build system for JavaScript and TypeScript monorepos.

This README walkthrough focuses on the **Nx** approach.

---

# Generate Workspace

To create a new Nx workspace named `plmproj`, run the following command:

```sh
npx create-nx-workspace@latest plmproj
```

### What Happens:
- Nx scaffolds a new workspace with the name `plmproj`.
- You will be prompted to choose options for the workspace setup.
- A folder named `plmproj` is created with a structured layout for managing applications and libraries.
