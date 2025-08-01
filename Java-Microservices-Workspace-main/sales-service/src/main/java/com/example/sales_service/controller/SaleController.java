package com.example.sales_service.controller;

import com.example.sales_service.model.Sale;
import com.example.sales_service.repository.SaleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api")
@CrossOrigin("*")
public class SaleController {

    @Autowired
    SaleRepository saleRepository;

    @PostMapping("/sale")
    public ResponseEntity<Sale> createSale(@RequestBody Sale sale) {
        try {
            Sale _sale = saleRepository.save(sale);
            return new ResponseEntity<>(_sale, HttpStatus.CREATED);
        } catch (Exception ex) {
            return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @GetMapping("/sales")
    public ResponseEntity<List<Sale>> getAllSales() {
        try {
            List<Sale> sales = new ArrayList<>();
            saleRepository.findAll().forEach(sales::add);

            if (sales.isEmpty()) {
                return new ResponseEntity<>(HttpStatus.NO_CONTENT);
            }

            return new ResponseEntity<>(sales, HttpStatus.OK);
        } catch (Exception ex) {
            return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @GetMapping("/sale/{id}")
    public ResponseEntity<Sale> getSaleById(@PathVariable("id") Long id) {
        try {
            Optional<Sale> saleData = saleRepository.findById(id);
            return saleData.map(sale -> new ResponseEntity<>(sale, HttpStatus.OK))
                    .orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
        } catch (Exception ex) {
            return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @PutMapping("/sale/{id}")
    public ResponseEntity<Sale> updateSale(@PathVariable("id") Long id, @RequestBody Sale sale) {
        Optional<Sale> saleData = saleRepository.findById(id);

        if (saleData.isPresent()) {
            Sale _sale = saleData.get();
            _sale.setSaleDate(sale.getSaleDate());
            _sale.setProductName(sale.getProductName());
            _sale.setTotalAmount(sale.getTotalAmount());
            _sale.setStatus(sale.getStatus());
            return new ResponseEntity<>(saleRepository.save(_sale), HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    @DeleteMapping("/sale/{id}")
    public ResponseEntity<HttpStatus> deleteSale(@PathVariable("id") Long id) {
        try {
            saleRepository.deleteById(id);
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        } catch (Exception ex) {
            return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
}
