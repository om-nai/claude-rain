import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  template: `
    <footer class="ds-footer">
      <small>
        <i class="bi bi-train-front-fill me-1"></i>
        RailConnect &copy; {{ currentYear }} &mdash; Built with Spring Boot &amp; Angular
      </small>
    </footer>
  `
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
}
