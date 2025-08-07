import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CategoriesService, CategoryDto } from '@proxy/categories';
import { GetProductListDto, ProductDto, ProductsService } from '@proxy/products';
import { th } from 'date-fns/locale';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss'
})
export class ProductListComponent implements OnInit {
  products : ProductDto[];
  categories: CategoryDto[];

  constructor(private productService:ProductsService , private categoryService : CategoriesService , private router : Router){}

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

  deleteProduct(id: number){
    this.productService.deleteProduct(id).subscribe(response =>{
      this.loadproduct();
    })
  }
   goto(){
    this.router.navigate(['/products/create'])
   }
}
