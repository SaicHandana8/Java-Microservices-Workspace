package com.example.product_service.model;



import jakarta.persistence.*;

@Entity
@Table(name = "products")
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long productId;

    private String name;
    private double price;
    private int quantityAvailable;


    public Product() {
    }


    public Product(String name, double price, int quantityAvailable) {
        super();
        this.name = name;
        this.price = price;
        this.quantityAvailable = quantityAvailable;
    }


    public Long getProductId() {
        return productId;
    }

    public void setProductId(Long productId) {
        this.productId = productId;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public double getPrice() {
        return price;
    }

    public void setPrice(double price) {
        this.price = price;
    }

    public int getQuantityAvailable() {
        return quantityAvailable;
    }

    public void setQuantityAvailable(int quantityAvailable) {
        this.quantityAvailable = quantityAvailable;
    }


    @Override
    public String toString() {
        return "Product [productId=" + productId + ", name=" + name + ", price=" + price
                + ", quantityAvailable=" + quantityAvailable + "]";
    }
}
