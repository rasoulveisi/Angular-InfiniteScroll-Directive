import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RickAndMortyComponent } from './rick-and-morty.component';

describe('RickAndMortyComponent', () => {
  let component: RickAndMortyComponent;
  let fixture: ComponentFixture<RickAndMortyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ RickAndMortyComponent ],
      providers: [provideHttpClient(), provideHttpClientTesting()]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RickAndMortyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    TestBed.inject(HttpTestingController).verify();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    TestBed.inject(HttpTestingController).expectOne('https://rickandmortyapi.com/api/character/?page=0&status=').flush({ results: [] });
  });

  it('should render an HTTP response without manual change detection', async () => {
    TestBed.inject(HttpTestingController).expectOne('https://rickandmortyapi.com/api/character/?page=0&status=').flush({
      results: [{ id: 1, name: 'Rick Sanchez', status: 'Alive' }]
    });
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('.table-row').textContent).toContain('Rick Sanchez');
    expect(fixture.nativeElement.querySelector('.spiner')).toBeNull();
  });
});
