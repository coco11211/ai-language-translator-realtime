# Contributing to AI Language Translator

Thank you for your interest in contributing to AI Language Translator! This document provides guidelines and instructions for contributing to the project.

## 🚀 Getting Started

### Prerequisites

- Windows 11 (or Windows 10 for development)
- Node.js 18 or higher
- npm or yarn
- Git
- Code editor (VS Code recommended)

### Setup Development Environment

1. **Fork and Clone**
   ```bash
   git clone https://github.com/your-username/ai-language-translator-realtime.git
   cd ai-language-translator-realtime
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Create Environment File**
   ```bash
   cp .env.example .env
   # Edit .env with your API keys (optional for development)
   ```

4. **Start Development Server**
   ```bash
   npm start
   ```

## 📋 Development Workflow

### Branch Naming

- `feature/` - New features (e.g., `feature/offline-mode`)
- `fix/` - Bug fixes (e.g., `fix/translation-error`)
- `docs/` - Documentation updates (e.g., `docs/update-readme`)
- `refactor/` - Code refactoring (e.g., `refactor/translation-service`)
- `test/` - Test additions (e.g., `test/add-unit-tests`)

### Commit Messages

Follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

**Examples:**
```
feat(translator): add offline translation mode
fix(history): resolve search filter bug
docs(readme): update installation instructions
```

### Pull Request Process

1. **Create a Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make Changes**
   - Write clean, documented code
   - Follow existing code style
   - Add tests if applicable

3. **Test Thoroughly**
   ```bash
   npm run lint          # Check code style
   npm test             # Run tests
   npm run build        # Ensure it builds
   ```

4. **Commit Changes**
   ```bash
   git add .
   git commit -m "feat: add your feature"
   ```

5. **Push to Your Fork**
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Open Pull Request**
   - Go to GitHub and create a PR
   - Fill out the PR template
   - Link any related issues

## 🎯 Code Guidelines

### TypeScript

- Use TypeScript strict mode
- Define proper types (avoid `any` when possible)
- Use interfaces for object shapes
- Document complex functions with JSDoc

```typescript
/**
 * Translates text from source language to target language
 * @param text - Text to translate
 * @param sourceLang - Source language code
 * @param targetLang - Target language code
 * @returns Translated text
 */
async function translateText(
  text: string,
  sourceLang: string,
  targetLang: string
): Promise<string> {
  // Implementation
}
```

### React Components

- Use functional components with hooks
- Keep components focused and single-purpose
- Use meaningful prop names
- Extract reusable logic into custom hooks

```typescript
interface TranslatorPanelProps {
  settings: Settings;
  onTranslate?: (result: Translation) => void;
}

const TranslatorPanel: React.FC<TranslatorPanelProps> = ({ settings, onTranslate }) => {
  // Component logic
};
```

### File Organization

- One component per file
- Co-locate related files
- Use index files for cleaner imports
- Keep files under 300 lines

### Naming Conventions

- **Components**: PascalCase (e.g., `TranslatorPanel.tsx`)
- **Files**: camelCase (e.g., `translationService.ts`)
- **Variables/Functions**: camelCase (e.g., `translateText`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `MAX_HISTORY_ITEMS`)
- **Types/Interfaces**: PascalCase (e.g., `TranslationResult`)

## 🧪 Testing

### Writing Tests

- Write tests for new features
- Update tests when modifying existing code
- Aim for meaningful test coverage
- Use descriptive test names

```typescript
describe('TranslationService', () => {
  it('should translate text correctly', async () => {
    const result = await translateText('Hello', 'en', 'es');
    expect(result).toBe('Hola');
  });

  it('should handle errors gracefully', async () => {
    const result = await translateText('', 'en', 'es');
    expect(result).toBe('');
  });
});
```

### Running Tests

```bash
npm test              # Run all tests
npm test -- --watch   # Watch mode
npm test -- --coverage # Coverage report
```

## 🐛 Reporting Bugs

### Before Submitting

- Check existing issues
- Test on latest version
- Gather relevant information

### Bug Report Template

```markdown
**Description**
Clear description of the bug

**Steps to Reproduce**
1. Go to '...'
2. Click on '...'
3. See error

**Expected Behavior**
What should happen

**Actual Behavior**
What actually happens

**Environment**
- OS: Windows 11
- App Version: 1.0.0
- Node Version: 18.x

**Screenshots**
If applicable

**Additional Context**
Any other relevant information
```

## 💡 Feature Requests

### Before Submitting

- Check if feature already exists
- Check existing feature requests
- Consider if it fits project scope

### Feature Request Template

```markdown
**Problem Statement**
What problem does this solve?

**Proposed Solution**
How should it work?

**Alternatives Considered**
Other approaches you've thought about

**Additional Context**
Mockups, examples, etc.
```

## 📚 Documentation

### What to Document

- New features and APIs
- Configuration options
- Breaking changes
- Migration guides

### Documentation Style

- Clear and concise
- Include code examples
- Use proper markdown formatting
- Add screenshots for UI changes

## ✅ Code Review Process

### As a Contributor

- Respond to feedback promptly
- Make requested changes
- Keep discussions professional
- Be open to suggestions

### As a Reviewer

- Be constructive and respectful
- Explain reasoning for changes
- Approve when ready
- Help improve code quality

## 🎨 UI/UX Contributions

### Design Guidelines

- Follow Material Design principles
- Maintain Windows 11 aesthetic
- Ensure accessibility (WCAG 2.1)
- Test on different screen sizes
- Use existing color palette

### Accessibility

- Proper ARIA labels
- Keyboard navigation
- Screen reader support
- Sufficient color contrast
- Focus indicators

## 🔒 Security

### Reporting Security Issues

**DO NOT** open public issues for security vulnerabilities.

Instead:
1. Email security@example.com
2. Include detailed description
3. Wait for response before disclosure

### Security Best Practices

- Never commit API keys or secrets
- Validate all user input
- Use context isolation in Electron
- Follow OWASP guidelines
- Keep dependencies updated

## 📝 License

By contributing, you agree that your contributions will be licensed under the MIT License.

## 🙏 Recognition

Contributors will be:
- Listed in CONTRIBUTORS.md
- Mentioned in release notes
- Credited in relevant documentation

## 📞 Getting Help

- **Questions**: Open a GitHub Discussion
- **Chat**: Join our Discord (if available)
- **Email**: dev@example.com

## 🎉 Thank You!

Your contributions make this project better for everyone. We appreciate your time and effort!

---

Happy coding! 🚀
