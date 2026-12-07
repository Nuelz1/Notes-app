
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

import { PagesRoutingModule } from './pages-routing.module';
import { PagesComponent } from './pages.component';
import { IntegrationsPageComponent } from './integrations-page/integrations-page.component';
import { TestingPageComponent } from './testing-page/testing-page.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Testing2Component } from './testing2/testing2.component';
import { EditPageComponent } from './testing-page/edit-page/edit-page.component';
import { ViewDetailPageComponent } from './testing-page/view-detail-page/view-detail-page.component';
import { CreateNewComponent } from './testing-page/create-new/create-new.component';
import { FiltersPageComponent } from './filters-page/filters-page.component';
import { RoutingPageComponent } from './routing-page/routing-page.component';
import { FormDuplicationPageComponent } from './form-duplication-page/form-duplication-page.component';
import { CdnPageComponent } from './cdn-page/cdn-page.component';
import { ComplexityPageComponent } from './complexity-page/complexity-page.component';
import { StarsComponent } from '../Shared/stars.component';
import { CommonIssuesPageComponent } from './common-issues-page/common-issues-page.component';
import { RxjsPageComponent } from './rxjs-page/rxjs-page.component';
import { ExercisesComponent } from './exercises/exercises.component';
import { OtherNotesComponent } from './other-notes/other-notes.component';
import { ShopPageComponent } from './shop-page/shop-page.component';
import { ProductCardComponent } from './shop-page/product-card/product-card.component';
import { ProductFormModalComponent } from './shop-page/modals/product-form-modal/product-form-modal.component';
import { ProductDetailsModalComponent } from './shop-page/modals/product-details-modal/product-details-modal.component';
import { DeleteConfirmationModalComponent } from './shop-page/modals/delete-confirmation-modal/delete-confirmation-modal.component';


@NgModule({
  declarations: [
    PagesComponent,
    TestingPageComponent,
    IntegrationsPageComponent,
    Testing2Component,
    EditPageComponent,
    ViewDetailPageComponent,
    CreateNewComponent,
    FiltersPageComponent,
    RoutingPageComponent,
    FormDuplicationPageComponent,
    CdnPageComponent,
    ComplexityPageComponent,
    StarsComponent,
    CommonIssuesPageComponent,
    RxjsPageComponent,
    ExercisesComponent,
    OtherNotesComponent,
    ShopPageComponent,
    ProductCardComponent,
    ProductFormModalComponent,
    ProductDetailsModalComponent,
    DeleteConfirmationModalComponent,
  ],
  imports: [
    CommonModule,
    PagesRoutingModule,
    ReactiveFormsModule,
    NgbModule,
    FormsModule
  ]
})
export class PagesModule { }
