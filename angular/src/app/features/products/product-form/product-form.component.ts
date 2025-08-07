import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Categories } from '@proxy';
import { CategoriesService, CategoryDto } from '@proxy/categories';
import { CreateUpdateProductDto, GetProductListDto, ProductDto, ProductsService } from '@proxy/products';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule , CommonModule],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.scss'
})
export class ProductFormComponent implements OnInit{
  products : ProductDto[];
  categories: CategoryDto[];

  constructor(private productService:ProductsService , private categoryService : CategoriesService ){}

  newProduct: CreateUpdateProductDto = {
  nameAr: '',
  nameEn: '',
  descriptionAr: '',
  descriptionEn: '',
  categoryId: 0,
  id: 0 
};

 ngOnInit(): void {
    this.loadproduct();
    this.loadcategroy();
  }

loadproduct(){
    const input: GetProductListDto={
      filter:'',
      sorting:'',
      skipCount: 0,
      maxResultCount: 10
    }

    this.productService.getList(input).subscribe(response => {
      this.products=response.items
    })
  }

  loadcategroy(){
    this.categoryService.getList({ skipCount:0,maxResultCount:10}).subscribe(response => {
      this.categories=response.items
      console.log(this.categories)
    })
  }

  createProduct(): void {
    this.productService.createProduct(this.newProduct).subscribe(() => {
      this.loadproduct();
    });
}


}
