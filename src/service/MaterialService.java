package service;

import java.util.List;
import java.util.Map;

import material.InStock;
import material.InStockDetail;
import material.InStockDevice;
import material.InStockQuestion;
import material.Invoice;
import material.PurchaseOrder;
import material.PurchaseOrderDetail;
import material.PurchaseReqDetail;
import material.SaleOrder;
import material.SaleOrderDetail;
import material.ShipReq;
import material.ShipReqDetail;
import material.Stock;
import util.PageBean;
import fr.opensagres.xdocreport.document.IXDocReport;
import fr.opensagres.xdocreport.template.IContext;
public interface MaterialService
{   
	//------------------------------------------------采购申请单--------------------------------------------------
	// 获得采购申请列表
	@SuppressWarnings("unchecked")
	public PageBean getPurchaseReqPage(int pageSize,int pageNo,Map<String, String> map);
	//根据产品列表生成采购计划
	public Integer createPurchaseReq(Integer supplierId,Integer reqId,String empCode,String empName);
	// 修改采购申请信息
	public void updatePurchaseReq(Integer reqId);
	// 删除采购申请信息
	public void delPurchaseReq(Integer reqId);
	//获得采购申请明细列表
	public List<Object[]> getPurchaseReqDetailByCode(Integer reqId);
	//根据人员和申请时间查询 采购申请
	public List<PurchaseReqDetail> getPurchaseReqDetailByEmp(Map<String, String> map);
	
	//添加采购申请明细
	public void savePurchaseReqDetail(PurchaseReqDetail prd);
	//更新采购申请明细
	public void updatePurchaseReqDetail(PurchaseReqDetail prd);
	//删除采购申请明细
	public void delPurchaseReqDetail(PurchaseReqDetail prd);
	// 部门审核
	public void confirmDept(Integer reqId,String empCode,String empName);
	// 生成采购订单
	public void createPurchaseOrder(Integer reqId,String empCode,String empName);
	//------------------------------------------------采购订单----------------------------------------------------------
	// 获得采购订单列表
	@SuppressWarnings("unchecked")
	public PageBean getPurchaseOrderPage(int pageSize,int pageNo,Map<String, String> map);
	//根据采购订单生成入库单据
	public Integer createInStock(Integer inId,Integer orderId,String empCode,String empName);
	// 增加采购订单信息
	public void savePurchaseOrder(PurchaseOrder purchaseOrder);
	// 修改采购订单信息
	public void updatePurchaseOrder(PurchaseOrder pr);
	// 上传附件
	public void updatePurchaseOrder(Integer orderId,String fileName);
	// 撤销采购订单信息
	public void canclePurchaseOrder(Integer reqId);
	//获得采购申请订单明细列表
	public List<Object[]> getPurchaseOrderDetailByCode(Integer orderId);
	//添加采购申请订单明细
	public void savePurchaseOrderDetail(PurchaseOrderDetail pod);
	//更新采购申请订单明细
	public void updatePurchaseOrderDetail(PurchaseOrderDetail pod);
	//删除采购申请订单明细
	public void delPurchaseOrderDetail(PurchaseOrderDetail pod);
	//------------------------------------------------订单入库----------------------------------------------------------
	//订单入库
	@SuppressWarnings("unchecked")
	public PageBean getInStockPage(int pageSize,int pageNo,Map<String, String> map);
	public void saveInStock(Integer inId,String empCode,String empName);
	public void updateInStock(InStock is);
	public void delInStock(Integer inId);
	//订单入库明细
	public List<Object[]> getInStockDetailByCode(Integer inId);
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
	//根据产品列表生成销售订单
	public Integer createSaleOrder(Integer supplierId,Integer sorderId,String empCode,String empName);
	public void confirmSaleOrder(Integer sorderId);
	public IContext initSaleOrderWord(Integer sorderId,IContext context,IXDocReport report);
	public void updateSaleOrder(SaleOrder so);
	public void delSaleOrder(Integer sorderId);
	// 撤销销售订单信息
	public void cancleSaleOrder(Integer sorderId);
	//销售订单明细
	public List<Object[]> getSaleOrderDetailByCode(Integer sorderId,String isSave);
	public void saveSaleOrderDetail(SaleOrderDetail sod);
	public void updateSaleOrderDetail(SaleOrderDetail sod);
	public void delSaleOrderDetail(SaleOrderDetail sod);
	//发货申请----------------------------------------------------------------------------
	public Integer createShipReq(Integer shipId,Integer sorderId,String empCode,String empName);
	public IContext initShipReqWord(Integer shipId,IContext context,IXDocReport report);
	@SuppressWarnings("unchecked")
	public PageBean getShipReqPage(int pageSize,int pageNo,Map<String, String> map);
	public void saveShipReq(Integer shipId,String empCode,String empName);
	public void updateShipReq(ShipReq sr);
	public void saveExpress(ShipReq sr);
	public void updateShipReq(Integer shipId,String filePath);
	// 上传回执
	public void updateOutStock(Integer shipId,String fileName);
	//发货申请明细
	public List<Object[]> getShipReqDetailByCode(Integer shipId);
	public void saveShipReqDetail(ShipReqDetail srd);
	public void updateShipReqDetail(ShipReqDetail srd);
	public void delShipReqDetail(ShipReqDetail srd);
	public void saveShipReqLotNo(ShipReqDetail srd);
	public void confirmOutStock(Integer shipId,String empCode,String empName);
	//查询发票信息
	public List<Object[]> getInvoiceByCode(Integer sorderId);
	public void saveResponseInvoice(Invoice invoice);
	//库存管理----------------------------------------------------------------------------
	@SuppressWarnings("unchecked")
	public PageBean getStockPage(int pageSize,int pageNo,Map<String, String> map);
	public void saveStock(Stock s);
	public void updateStock(Stock s);
	public void delStock(Integer stockId);
}
