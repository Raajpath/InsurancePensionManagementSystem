package com.imps.persistence.dao;


import com.imps.persistence.entity.Customer;
import com.imps.persistence.exception.CustomerNotFoundException;
import com.imps.persistence.exception.DatabaseException;
import com.imps.persistence.util.HibernateUtil;
import org.hibernate.Session;
import org.hibernate.Transaction;


import java.util.List;
import java.util.Optional;

public class CustomerDaoImpl implements  CustomerDAO {


    @Override
    public Customer save(Customer customer) {
        System.out.println("Customer getting created..");
        Transaction transaction = null;

        try(Session session = HibernateUtil.getSessionFactory().openSession()){
            transaction= session.beginTransaction();
            session.persist(customer);
            transaction.commit();
            System.out.println("Customer created successfully!");
            return customer;
        }
        catch (Exception e) {

            System.out.println("============= ROOT CAUSE =============");
            e.printStackTrace();

            if (transaction != null) {
                try {
                    transaction.rollback();
                } catch (Exception rollbackException) {
                    System.out.println("Rollback failed:");
                    rollbackException.printStackTrace();
                }
            }

            throw new DatabaseException("Unable to save customer", e);
        }

    }

    @Override
    public Customer update(Customer customer) {
        Transaction transaction = null;
        try(Session session = HibernateUtil.getSessionFactory().openSession()){
            transaction = session.beginTransaction();
            Customer updatedCustomer = session.merge(customer);
            transaction.commit();
            return updatedCustomer;
        } catch (Exception onUpdateError){
            if(transaction !=null && transaction.isActive()){
                transaction.rollback();
            }
            throw new DatabaseException("Unable to update customer ",onUpdateError);
        }

    }

    @Override
    public Optional<Customer> findById(Long customerId) {

        try(Session session = HibernateUtil.getSessionFactory().openSession()){
            Customer customer = session.get(Customer.class,customerId);
            return Optional.ofNullable(customer);
        }

    }

    @Override
    public List<Customer> findAll() {
        try(Session session = HibernateUtil.getSessionFactory().openSession()){
            return session.createQuery("FROM Customer", Customer.class).getResultList();
        }
    }

    @Override
    public void delete(Long customerId) {
        Transaction transaction = null;
        try (Session session = HibernateUtil.getSessionFactory().openSession()) {
            transaction = session.beginTransaction();
            Customer customer = session.get(Customer.class, customerId);
            if (customer == null) {
                throw new CustomerNotFoundException(customerId);
            }
            session.remove(customer);
            transaction.commit();
        } catch (Exception onDeleteError) {
            if (transaction != null && transaction.isActive()) {
                transaction.rollback();
            }
            throw new DatabaseException("Unable to delete customer "+onDeleteError);
        }
    }

}
