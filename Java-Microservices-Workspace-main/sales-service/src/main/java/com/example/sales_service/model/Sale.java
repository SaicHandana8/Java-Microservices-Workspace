package com.example.sales_service.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "sales")
public class Sale {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long saleId;

    private LocalDateTime saleDate;

    private String productName;

    private double totalAmount;

    private String status; // "PENDING" or "COMPLETED"

    public Sale() {
    }

    public Sale(LocalDateTime saleDate, String productName, double totalAmount, String status) {
        this.saleDate = saleDate;
        this.productName = productName;
        this.totalAmount = totalAmount;
        this.status = status;
    }

    public Long getSaleId() {
        return saleId;
    }

    public void setSaleId(Long saleId) {
        this.saleId = saleId;
    }

    public LocalDateTime getSaleDate() {
        return saleDate;
    }

    public void setSaleDate(LocalDateTime saleDate) {
        this.saleDate = saleDate;
    }

    public String getProductName() {
        return productName;
    }

    public void setProductName(String productName) {
        this.productName = productName;
    }

    public double getTotalAmount() {
        return totalAmount;
    }

    public void setTotalAmount(double totalAmount) {
        this.totalAmount = totalAmount;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    @Override
    public String toString() {
        return "Sale [saleId=" + saleId + ", saleDate=" + saleDate + ", productName=" + productName
                + ", totalAmount=" + totalAmount + ", status=" + status + "]";
    }
}
