package dao;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

import material.InStock;
import material.InStockDetail;
import material.InStockDevice;
import material.InStockQuestion;
import material.Invoice;
import material.PurchaseOrder;
import material.PurchaseOrderDetail;
import material.PurchaseReq;
import material.PurchaseReqDetail;
import material.SaleOrder;
import material.SaleOrderDetail;
import material.ShipPdf;
import material.ShipReq;
import material.ShipReqDetail;
import material.Stock;
import util.PageBean;

public interface MaterialDao
{	
	//采购申请单----------------------------------------------------------------------------
	@SuppressWarnings("unchecked")
	public PageBean getPurchaseReqPage(int pageSize,int pageNo,Map<String, String> map);
	public PurchaseReq getPurchaseReq(Integer reqId);
	public void savePurchaseReq(PurchaseReq pr);
	public void updatePurchaseReq(PurchaseReq pr);
	public boolean delPurchaseReq(Integer reqId);
	public boolean delPurchaseReqDetailById(Integer reqId);
	//采购申请单明细
	public List<Object[]> getPurchaseReqDetailByCode(Integer reqId);
	public List<PurchaseReqDetail> getPurchaseReqDetailByReqId(Integer reqId);
	public List<PurchaseReqDetail> getPurchaseReqDetailByEmp(Map<String, String> map);
	public PurchaseReqDetail getPurchaseReqDetailById(PurchaseReqDetail prd);
	public void savePurchaseReqDetail(PurchaseReqDetail prd);
	public void updatePurchaseReqDetail(PurchaseReqDetail prd);
	public void delPurchaseReqDetail(PurchaseReqDetail prd);
	public Object createPurchaseOrder(Integer reqId,String empCode,String empName);
	//采购订单----------------------------------------------------------------------------
	@SuppressWarnings("unchecked")
	public PageBean getPurchaseOrderPage(int pageSize,int pageNo,Map<String, String> map);
	public PurchaseOrder getPurchaseOrder(Integer orderId);
	public List<PurchaseOrder> getPurchaseOrderByReqId(Integer reqId);//根据订单引用采购申请单reqId查询订单
	public void savePurchaseOrder(PurchaseOrder po);
	public void updatePurchaseOrder(PurchaseOrder po);
	public boolean delPurchaseOrder(Integer orderId);
	public boolean delPurchaseOrderDetailById(Integer orderId);
	//采购订单明细
	public List<Object[]> getPurchaseOrderDetailByCode(Integer orderId);
	public List<PurchaseOrderDetail> getPurchaseOrderDetailByOrderId(Integer orderId);
	public void savePurchaseOrderDetail(PurchaseOrderDetail pod);
	public void updatePurchaseOrderDetail(PurchaseOrderDetail pod);
	public void delPurchaseOrderDetail(PurchaseOrderDetail pod);
	//订单入库----------------------------------------------------------------------------
	@SuppressWarnings("unchecked")
	public PageBean getInStockPage(int pageSize,int pageNo,Map<String, String> map);
	public InStock getInStock(Integer inId);
	public void saveInStock(InStock pr);
	public void updateInStock(InStock pr);
	public Object confirmInStock(Integer inId,String empCode,String empName);
	public boolean delInStock(Integer inId);
	public boolean delInStockDetailById(Integer inId);
	public boolean delInStockQuestionById(Integer inId);
	public boolean delInStockDeviceById(Integer inId);
	//订单入库明细
	public List<Object[]> getInStockDetailByCode(Integer inId);
	public List<InStockDetail> getInStockDetailDetailByInId(Integer inId);
	public InStockDetail getInStockDetailDetailByInId(InStockDetail isd);
	public void saveInStockDetail(InStockDetail isd);
	public void updateInStockDetail(InStockDetail isd);
	public void delInStockDetail(InStockDetail isd);
	//订单入库问题记录
	public List<Object[]> getInStockQuestionByCode(Integer inId);
	public void saveInStockQuestion(InStockQuestion isq);
	public void updateInStockQuestion(InStockQuestion isq);
	public void delInStockQuestion(InStockQuestion isq);
	//设备
	public List<Object[]> getInStockDeviceByCode(Integer inId,Integer sId);
	public void saveInStockDevice(InStockDevice isd);
	public void updateInStockDevice(InStockDevice isd);
	public void delInStockDevice(InStockDevice isd);
	//销售订单----------------------------------------------------------------------------
	@SuppressWarnings("unchecked")
	public PageBean getSaleOrderPage(int pageSize,int pageNo,Map<String, String> map);
	public SaleOrder getSaleOrder(Integer sorderId);
	public void saveSaleOrder(SaleOrder so);
	public void updateSaleOrder(SaleOrder so);
	public boolean delSaleOrder(Integer sorderId);
	public boolean delSaleOrderDetailById(Integer sorderId);
	//销售订单明细
	public List<Object[]> getSaleOrderDetailByCode(Integer sorderId,String isSave);
	public List<SaleOrderDetail> getSaleOrderDetailBySorderId(Integer sorderId);
	public SaleOrderDetail getSaleOrderDetailBySorderId(SaleOrderDetail sod);
	public void saveSaleOrderDetail(SaleOrderDetail sod);
	public void updateSaleOrderDetail(SaleOrderDetail sod);
	public void delSaleOrderDetail(SaleOrderDetail sod);
	public Object createShipReq(Integer reqId,String empCode,String empName);
	public BigDecimal getPrice(String agencyCode,Integer sId);
	//发票信息----------------------------------------------------------------------------
	public List<Invoice> getInvoiceBySorderId(Integer sorderId);
	public Invoice getInvoiceBySorderId(Invoice invoice);
	public void saveInvoice(Invoice invoice);
	public void updateInvoice(Invoice invoice);
	public void delInvoice(Invoice invoice);
	//发货申请----------------------------------------------------------------------------
	@SuppressWarnings("unchecked")
	public PageBean getShipReqPage(int pageSize,int pageNo,Map<String, String> map);
	public ShipReq getShipReq(Integer shipId);
	public ShipReq getShipReqBySorderId(Integer sorderId);
	public void saveShipReq(ShipReq sr);
	public void updateShipReq(ShipReq sr);
	public Object createOutStock(Integer shipId,String empCode,String empName);
	public boolean delShipReq(Integer shipId);
	public boolean delShipReqDetailById(Integer shipId);
	//发货申请明细
	public List<Object[]> getShipReqDetailByCode(Integer shipId);
	public List<ShipReqDetail> getShipReqDetailByShipId(Integer shipId);
	public ShipReqDetail getShipReqDetailByShipId(ShipReqDetail srd);
	public void saveShipReqDetail(ShipReqDetail srd);
	public void updateShipReqDetail(ShipReqDetail srd);
	public void delShipReqDetail(ShipReqDetail srd);
	
	//pdf
	public List<Object[]> getShipPdfByCode(Integer shipId);
	public List<ShipPdf> getShipPdfByShipId(Integer shipId);
	public ShipPdf getShipPdfByShipId(ShipPdf pdf);
	public void saveShipPdf(ShipPdf pdf);
	public void delShipPdf(ShipPdf pdf);
	public boolean delShipPdfByShipId(Integer shipId);
	//发票
	public List<Object[]> getInvoiceByCode(Integer sorderId);
	//库存管理----------------------------------------------------------------------------
	@SuppressWarnings("unchecked")
	public PageBean getStockPage(int pageSize,int pageNo,Map<String, String> map);
	public Stock getStockById(Integer sId);
	public void saveStock(Stock pr);
	public void updateStock(Stock pr);
	public boolean delStock(Integer stockId);
	
}