import { ChangeDetectionStrategy, Component, ElementRef, viewChild, input, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FamilyMember } from '../../models/user.model';
import type { Chart } from 'chart.js';

declare var Chart: any;

@Component({
  selector: 'app-vitals-chart',
  templateUrl: './vitals-chart.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
})
export class VitalsChartComponent {
  member = input.required<FamilyMember>();
  canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('chartCanvas');
  
  private chartInstance?: Chart;

  constructor() {
    effect(() => {
      const memberData = this.member();
      if (memberData) {
        this.renderChart(memberData);
      }
    });
  }

  private renderChart(member: FamilyMember): void {
    const weightData = member.vitals
      .filter(v => v.weightKg != null)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    if (this.chartInstance) {
      this.chartInstance.destroy();
    }
    
    if (this.canvas() && weightData.length > 1) {
      const ctx = this.canvas().nativeElement.getContext('2d');
      if (ctx) {
        this.chartInstance = new Chart(ctx, {
          type: 'line',
          data: {
            labels: weightData.map(v => new Date(v.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })),
            datasets: [{
              label: 'Weight (kg)',
              data: weightData.map(v => v.weightKg),
              fill: true,
              backgroundColor: 'rgba(79, 70, 229, 0.1)',
              borderColor: 'rgba(79, 70, 229, 1)',
              tension: 0.3,
              pointBackgroundColor: 'rgba(79, 70, 229, 1)',
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
              y: { beginAtZero: false, title: { display: true, text: 'Weight (kg)' } },
              x: { grid: { display: false } }
            },
            plugins: {
              legend: { display: false },
              tooltip: { mode: 'index', intersect: false },
            }
          }
        });
      }
    }
  }
}
