# Simac Triangle Website

Een moderne, responsive website voor Simac Triangle die hun IT-diensten en Central Station platform presenteert. Gebouwd met HTML5, CSS3, JavaScript en Bootstrap 5, met volledige ondersteuning voor meertaligheid.

## 🌟 Features

- **Responsive Design**: Werkt perfect op desktop, tablet en mobiele apparaten
- **Multi-language Support**: Nederlands (primair) en Engels, met eenvoudige uitbreiding naar andere talen
- **Modern UI/UX**: Clean design met Simac Triangle branding
- **Central Station Focus**: Dedicated sectie voor het Central Station platform
- **Interactive Elements**: Smooth scrolling, animaties en een functioneel contactformulier
- **SEO Optimized**: Meta tags, structured data en semantic HTML
- **Performance**: Geoptimaliseerd voor snelle laadtijden

## 🏗️ Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **CSS Framework**: Bootstrap 5.3.0
- **Icons**: Font Awesome 6.4.0
- **Internationalization**: Custom JavaScript i18n system
- **Version Control**: Git

## 📁 Project Structure

```
simac-triangle-website/
├── css/
│   └── styles.css          # Custom styling en Simac branding
├── js/
│   ├── i18n.js            # Internationalization module
│   └── main.js            # Hoofd JavaScript functionaliteit
├── lang/
│   ├── nl.json            # Nederlandse vertalingen
│   └── en.json            # Engelse vertalingen
├── img/                   # Afbeeldingen (placeholder)
├── docs/                  # Documentatie (toekomstig gebruik)
├── index.html             # Hoofd HTML bestand
├── README.md              # Project documentatie
└── .gitignore            # Git ignore bestand
```

## 🚀 Getting Started

### Prerequisites

- Een moderne webbrowser (Chrome, Firefox, Safari, Edge)
- Lokale webserver (optioneel maar aanbevolen)
- Git voor versie controle

### Local Development

1. **Clone de repository**:
   ```bash
   git clone https://github.com/simactriangle/simac-triangle-website.git
   cd simac-triangle-website
   ```

2. **Start een lokale server**:
   
   Met Python:
   ```bash
   python -m http.server 8000
   ```
   
   Met Node.js (http-server):
   ```bash
   npx http-server -p 8000
   ```
   
   Met PHP:
   ```bash
   php -S localhost:8000
   ```

3. **Open in browser**:
   ```
   http://localhost:8000
   ```

### Direct File Opening

Voor ontwikkeling kun je ook `index.html` direct in je browser openen, maar een lokale server is aanbevolen voor:
- CORS-compatibiliteit bij het laden van JSON bestanden
- Accuraat testen van relatieve paden
- Service worker functionaliteit (indien toegevoegd)

## 🌍 Multi-language Support

### Hoe het werkt

Het website gebruikt een custom internationalization (i18n) systeem:

1. **Taal detectie**: Automatisch op basis van browser voorkeur
2. **Lokale opslag**: Taal voorkeur wordt bewaard
3. **URL parameters**: Ondersteuning voor `?lang=en` parameters
4. **Fallback**: Altijd terugval naar Nederlands

### Nieuwe taal toevoegen

1. Maak een nieuw JSON bestand in `lang/` (bijv. `de.json` voor Duits)
2. Kopieer de structuur van `nl.json` en vertaal alle strings
3. Voeg de taalcode toe aan `supportedLanguages` in `js/i18n.js`
4. Voeg de taal toe aan de dropdown in `index.html`

### Vertaling systeem

Vertalingen gebruiken dot-notation voor geneste objecten:

```html
<h1 data-i18n="hero.title">Fallback text</h1>
```

```json
{
  "hero": {
    "title": "Nederlandse vertaling"
  }
}
```

## 🎨 Styling & Branding

### Kleurenschema

De website gebruikt CSS custom properties voor consistent branding:

```css
:root {
  --simac-primary: #0066cc;
  --simac-secondary: #004499;
  --simac-accent: #ff6b35;
  --simac-light: #f8f9fa;
  --simac-dark: #212529;
}
```

### Responsive Breakpoints

- **Mobile**: < 576px
- **Tablet**: 576px - 768px  
- **Desktop**: > 768px

### Customization

Om het design aan te passen:

1. **Kleuren**: Wijzig CSS custom properties in `css/styles.css`
2. **Typografie**: Pas font-family en sizes aan
3. **Layout**: Gebruik Bootstrap utilities of custom CSS
4. **Componenten**: Voeg nieuwe secties toe aan `index.html`

## 📝 Content Management

### Contact Informatie

Wijzig contactgegevens in:
- HTML: `index.html` (Contact sectie)
- Vertalingen: `lang/*.json` files

### Central Station Features

Features worden beheerd in:
- HTML: `#central-station` sectie
- CSS: `.central-station` gerelateerde styles  
- Vertalingen: `centralStation` object in JSON files

### Afbeeldingen

Vervang placeholder afbeeldingen in de `img/` folder:
- `hero-image.jpg` - Hero sectie afbeelding
- `central-station-dashboard.jpg` - Central Station screenshot

## 🚀 Deployment

### Static Hosting

De website is volledig statisch en kan gehost worden op:

- **GitHub Pages** (aanbevolen voor dit project)
- **Netlify** 
- **Vercel**
- **Azure Static Web Apps**
- **Amazon S3 + CloudFront**

### GitHub Pages Deployment

1. Push naar `main` branch
2. Ga naar Repository Settings > Pages
3. Selecteer `main` branch als bron
4. Website wordt beschikbaar op `https://simactriangle.github.io/simac-triangle-website/`

### Custom Domain

Voor een custom domain (bijv. `www.simactriangle.nl`):

1. Voeg een `CNAME` bestand toe met je domain
2. Configureer DNS bij je domain provider
3. Enable HTTPS in repository instellingen

## 🔧 Configuration

### Environment Variables

Voor productie kunnen omgevingsvariabelen gebruikt worden:

```javascript
const config = {
  analyticsId: process.env.ANALYTICS_ID || '',
  contactEndpoint: process.env.CONTACT_ENDPOINT || '/contact',
  environment: process.env.NODE_ENV || 'development'
};
```

### SEO Optimization

Voor betere SEO:

1. **Meta Tags**: Update in `<head>` sectie
2. **Structured Data**: Voeg JSON-LD toe
3. **Sitemap**: Maak `sitemap.xml`
4. **Robots.txt**: Configureer voor zoekmachines

## 🧪 Testing

### Browser Testing

Test in deze browsers:
- Chrome (laatste 2 versies)
- Firefox (laatste 2 versies) 
- Safari (laatste 2 versies)
- Edge (laatste 2 versies)

### Mobile Testing

Test op deze apparaten:
- iPhone (verschillende formaten)
- Android phones
- iPad / tablets

### Accessibility Testing

- Screen reader compatibility
- Keyboard navigation
- Color contrast ratios
- WCAG 2.1 guidelines

## 🤝 Contributing

### Development Workflow

1. **Fork** de repository
2. **Create** een feature branch: `git checkout -b feature/nieuwe-functie`
3. **Commit** wijzigingen: `git commit -m 'Voeg nieuwe functie toe'`
4. **Push** naar branch: `git push origin feature/nieuwe-functie`
5. **Create** een Pull Request

### Code Standards

- **HTML**: Semantic markup, accessible
- **CSS**: BEM methodology voor custom classes
- **JavaScript**: ES6+, documentatie voor functies
- **Git**: Conventional commit messages

### Review Process

Alle Pull Requests vereisen:
- Code review door team member
- Browser testing
- Accessibility check
- Performance review

## 📊 Analytics & Monitoring

### Google Analytics (optioneel)

```html
<!-- Global site tag (gtag.js) - Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_TRACKING_ID"></script>
```

### Performance Monitoring

Monitor deze metrics:
- **Page Load Time**: < 3 seconden
- **First Contentful Paint**: < 2 seconden  
- **Largest Contentful Paint**: < 2.5 seconden
- **Cumulative Layout Shift**: < 0.1

## 📞 Contact & Support

Voor vragen over deze website:

- **Development Team**: [Voeg contact informatie toe]
- **Content Updates**: [Content eigenaar]  
- **Technical Issues**: [IT ondersteuning]

## 📄 License

© 2024 Simac Triangle. Alle rechten voorbehouden.

---

**Laatste update**: December 2024  
**Versie**: 1.0.0