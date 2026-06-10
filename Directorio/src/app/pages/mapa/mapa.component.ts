import { Component } from '@angular/core';

@Component({
  selector: 'app-mapa',
  template: `
    <div style="background:#f5f5f5; min-height:100vh;">
      <div class="py-4 text-white text-center"
        style="background:linear-gradient(135deg, #1a1a2e, #6b2737);">
        <i class="bi bi-map" style="font-size:2.5rem; color:#e8ddd0;"></i>
        <h1 class="display-5 fw-bold mt-2">Mapa Interactivo</h1>
        <p style="opacity:.75;" class="mb-0">
          Haz clic en un marcador para ver horario y precio
        </p>
      </div>
      <div class="container-fluid py-3">
        <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
          <iframe
            src="https://www.google.com/maps/d/u/0/embed?mid=16btWsWEDVahYBfxCiiAxZGTiOr-W4R0&ehbc=2E312F"
            style="width:100%; height:650px; border:none;"
            allowfullscreen>
          </iframe>
        </div>
        <div class="row g-3 mt-2">
          <div class="col-12 col-md-4">
            <div class="card border-0 shadow-sm rounded-4 p-3 text-center h-100"
              style="border-left:4px solid #2d6a4f !important;">
              <i class="bi bi-circle-fill mb-2" style="color:#2d6a4f; font-size:1.2rem;"></i>
              <div class="fw-bold" style="color:#1a1a2e;">$ Económico</div>
              <div class="text-muted small">Menos de $100 por persona</div>
            </div>
          </div>
          <div class="col-12 col-md-4">
            <div class="card border-0 shadow-sm rounded-4 p-3 text-center h-100"
              style="border-left:4px solid #6b2737 !important;">
              <i class="bi bi-circle-fill mb-2" style="color:#6b2737; font-size:1.2rem;"></i>
              <div class="fw-bold" style="color:#1a1a2e;">$$ Moderado</div>
              <div class="text-muted small">Entre $100 y $250 por persona</div>
            </div>
          </div>
          <div class="col-12 col-md-4">
            <div class="card border-0 shadow-sm rounded-4 p-3 text-center h-100"
              style="border-left:4px solid #1a1a2e !important;">
              <i class="bi bi-circle-fill mb-2" style="color:#1a1a2e; font-size:1.2rem;"></i>
              <div class="fw-bold" style="color:#1a1a2e;">$$$ Premium</div>
              <div class="text-muted small">Más de $250 por persona</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class MapaComponent {}
