package com.example.order_service.model;



import jakarta.persistence.*;

@Entity
@Table(name = "orders")
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private long orderId;

    private String orderDate;
    private String productName;
    private double totalAmount;
    private String status;


    public Order() {
    }

    public Order(String orderDate, String productName, double totalAmount, String status) {
        super();
        this.orderDate = orderDate;
        this.productName = productName;
        this.totalAmount = totalAmount;
        this.status = status;
    }


    public long getOrderId() {
        return orderId;
    }

    public void setOrderId(long orderId) {
        this.orderId = orderId;
    }

    public String getOrderDate() {
        return orderDate;
    }

    public void setOrderDate(String orderDate) {
        this.orderDate = orderDate;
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
        return "Order [orderId=" + orderId + ", orderDate=" + orderDate + ", productName=" + productName
                + ", totalAmount=" + totalAmount + ", status=" + status + "]";
    }
}
