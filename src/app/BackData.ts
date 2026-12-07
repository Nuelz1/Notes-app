// import InMemoryDbService so that I can implement my class on InMemoryDbService, also to access the createDb method.
import { InMemoryDbService } from 'angular-in-memory-web-api';
// I use this interface as a type for strong typing data
import { IComplexData, IData, IObservableData } from './pages/testing-page/data-interface';

import { ProductRecord } from './pages/shop-page/Product-interface/product-record.interface';

export class BackData implements InMemoryDbService {
// id is a required field in InMemoryDbService. It gets data by id.
// All changes to this data is retained in memory.
  createDb(): { data: IData[], complexData: IComplexData[], observableData: IObservableData[], products: ProductRecord[] } {
    //first collection of data
    let data: IData[] = [
      {
        id: 1 ,
        serialNo: 2779,
        parameter:'Dollars',
        type:'Money',
        description: 'this is the unit of measuring weight',
      },
      {
        id: 2 ,
        serialNo: 8390,
        parameter:'Chioma',
        type:'Alien',
        description: 'this is of the alien species',
      },
      {
        id: 3 ,
        serialNo: 4256,
        parameter:'Pounds',
        type:'Money',
        description: 'this amount is probably enough',
      },
      {
        id: 4 ,
        serialNo: 2543,
        parameter:"Clava la Espada",
        type:'Song',
        description: 'this is a spanish song by Shiro Sagisu',
      },
      {
        id: 5 ,
        serialNo: 4276,
        parameter:'dataFromBack',
        type:'dataFromBack',
        description: 'uhn',
      },
      {
        id: 6 ,
        serialNo: 3689,
        parameter:'dataFromBack',
        type:'dataFromBack',
        description: 'ahn',
      },
      {
        id: 7 ,
        serialNo: 9001,
        parameter:'dataFromBack',
        type:'dataFromBack',
        description: 'ohn',
      },
      {
        id: 8 ,
        serialNo: 8881,
        parameter:'The Rumbling',
        type:'Song',
        description: "Bewaaaaaaaaare! It's coming for youuuuu.",
      },
    ];
    //second collection of data
    let complexData: IComplexData[] = [
      {
        id: 1 ,
        serialNo: 2779,
        title:'Dollars',
        type:'Money',
        description: 'this is the unit of measuring weight',
        rating: 3,
        tags: [],
      },
      {
        id: 2 ,
        serialNo: 8390,
        title:'Chioma',
        type:'Alien',
        description: 'this is of the alien species',
        rating: 2,
        tags: [],
      },
      {
        id: 3 ,
        serialNo: 4256,
        title:'Pounds',
        type:'Money',
        description: 'this amount is probably enough',
        rating: 4,
        tags: [],
      },
      {
        id: 4 ,
        serialNo: 2543,
        title:"Clava la Espada",
        type:'Song',
        description: 'this is a spanish song by Shiro Sagisu',
        rating: 2,
        tags: [],
      },
      {
        id: 5 ,
        serialNo: 4276,
        title:'complexBackStuff',
        type:'dataFromBack',
        description: 'uhn',
        rating: 5,
        tags: [],
      },
      {
        id: 6 ,
        serialNo: 3689,
        title:'complexBackStuff',
        type:'dataFromBack',
        description: 'ahn',
        rating: 5,
        tags: [],
      },
      {
        id: 7 ,
        serialNo: 9001,
        title:'complexBackStuff',
        type:'dataFromBack',
        description: 'ohn',
        rating: 1,
        tags: [],
      },
      {
        id: 8 ,
        serialNo: 8881,
        title:'The Rumbling',
        type:'Song',
        description: "Bewaaaaaaaaare! It's coming for youuuuu.",
        rating: 4.5,
        tags: [],
      },
    ];
    //third collection of data
    let observableData: IObservableData[] = [
      {
        id: 1 ,
        serialNo: 2779,
        title:'Dollars',
        type:'Money',
        description: 'this is the unit of measuring weight',
        rating: 3,
        status: true,
        tags: [],
      },
      {
        id: 2 ,
        serialNo: 8390,
        title:'Chioma',
        type:'Alien',
        description: 'this is of the alien species',
        rating: 2,
        status: true,
        tags: [],
      },
      {
        id: 3 ,
        serialNo: 4256,
        title:'Pounds',
        type:'Money',
        description: 'this amount is probably enough',
        rating: 4,
        status: false,
        tags: [],
      },
      {
        id: 4 ,
        serialNo: 2543,
        title:"Clava la Espada",
        type:'Song',
        description: 'this is a spanish song by Shiro Sagisu',
        rating: 2,
        status: true,
        tags: [],
      },
      {
        id: 5 ,
        serialNo: 4276,
        title:'complexBackStuff',
        type:'dataFromBack',
        description: 'uhn',
        rating: 5,
        status: false,
        tags: [],
      },
      {
        id: 6 ,
        serialNo: 3689,
        title:'complexBackStuff',
        type:'dataFromBack',
        description: 'ahn',
        rating: 5,
        status: false,
        tags: [],
      },
      {
        id: 7 ,
        serialNo: 9001,
        title:'complexBackStuff',
        type:'dataFromBack',
        description: 'ohn',
        rating: 1,
        status: false,
        tags: [],
      },
      {
        id: 8 ,
        serialNo: 8881,
        title:'The Rumbling',
        type:'Song',
        description: "Bewaaaaaaaaare! It's coming for youuuuu.",
        rating: 4.5,
        status: true,
        tags: [],
      },
    ];

    //collection of product data for shopPage
    let products: ProductRecord[] = [
  {
    id:1,
    productName: "Leather Loafers",
    productImage: "assets/Images/products/leather-loafers.jpg",
    price: 99.03,
    category: "Footwear",
    rating: 4.9,
    discount: 15
  },
  {
    id:2,
    productName: "Waterproof Rain Jacket",
    productImage: "assets/Images/products/waterproof-rain-jacket.jpg",
    price: 35.63,
    category: "Clothing",
    rating: 4.6
  },
  {
    id:3,
    productName: "Wool Knit Scarf",
    productImage: "assets/Images/products/wool-knit-scarf.jpg",
    price: 69.79,
    category: "Accessories",
    rating: 4.7,
    discount: 50
  },
  {
    id:4,
    productName: "Bluetooth Pocket Speaker",
    productImage: "assets/Images/products/bluetooth-pocket-speaker.jpg",
    price: 175.98,
    category: "Electronics",
    rating: 4.0,
    discount: 20
  },
  {
    id:5,
    productName: "Stainless Steel Chef Knife",
    productImage: "assets/Images/products/stainless-steel-chef-knife.jpg",
    price: 20.08,
    category: "Home & Kitchen",
    rating: 4.9,
    discount: 15
  },
  {
    id:6,
    productName: "Moisturizing Lip Balm",
    productImage: "assets/Images/products/moisturizing-lip-balm.jpg",
    price: 18.81,
    category: "Beauty & Personal Care",
    rating: 4.6
  },
  {
    id:7,
    productName: "Compact Bike Pump",
    productImage: "assets/Images/products/compact-bike-pump.jpg",
    price: 73.86,
    category: "Sports & Outdoors",
    rating: 4.1,
    discount: 20
  },
  {
    id:8,
    productName: "Remote Control Drone",
    productImage: "assets/Images/products/remote-control-drone.jpg",
    price: 20.63,
    category: "Toys & Games",
    rating: 4.5
  },
  {
    id:9,
    productName: "Athletic Training Shoes",
    productImage: "assets/Images/products/athletic-training-shoes.jpg",
    price: 119.64,
    category: "Footwear",
    rating: 4.8
  },
  {
    id:10,
    productName: "Tailored Blazer",
    productImage: "assets/Images/products/tailored-blazer.jpg",
    price: 17.12,
    category: "Clothing",
    rating: 4.8,
    discount: 10
  },
  {
    id:11,
    productName: "Stainless Steel Watch",
    productImage: "assets/Images/products/stainless-steel-watch.jpg",
    price: 23.21,
    category: "Accessories",
    rating: 4.8,
    discount: 15
  },
  {
    id:12,
    productName: "Ergonomic Wireless Mouse",
    productImage: "assets/Images/products/ergonomic-wireless-mouse.jpg",
    price: 116.51,
    category: "Electronics",
    rating: 4.2,
    discount: 15
  },
  {
    id:13,
    productName: "Premium Stainless Steel Chef Knife",
    productImage: "assets/Images/products/premium-stainless-steel-chef-knife.jpg",
    price: 14.72,
    category: "Home & Kitchen",
    rating: 4.7,
    discount: 10
  },
  {
    id:14,
    productName: "Charcoal Face Scrub",
    productImage: "assets/Images/products/charcoal-face-scrub.jpg",
    price: 43.21,
    category: "Beauty & Personal Care",
    rating: 4.7,
    discount: 50
  },
  {
    id:15,
    productName: "Yoga Mat with Carrying Strap",
    productImage: "assets/Images/products/yoga-mat-with-carrying-strap.jpg",
    price: 36.52,
    category: "Sports & Outdoors",
    rating: 4.5,
    discount: 30
  }]
  
    return { data, complexData, observableData, products };
  }
}
