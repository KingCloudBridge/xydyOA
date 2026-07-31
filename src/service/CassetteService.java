package service;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import medicine.YhDruginfo;
import util.PageBean;
import cassette.CassetteOrderDetail;
import cassette.CassetteOrderInfo;
import cassette.YhCassetteAssembleDetail;
import cassette.YhCassetteAssembleInfo;
import cassette.YhCassetteInvoice;
import cassette.YhCassetteShipDetail;
import cassette.YhCassetteShipInfo;
import cassette.YhCassetteVoucherDetail;
import cassette.YhCassetteVoucherInfo;
import cassette.YhPartVoucherDetail;
import cassette.YhPartVoucherInfo;
import financial.FYRemitClaim;

//药盒部门Action
public interface CassetteService
{
	/**
	 * Tab
	 * 1.订单处理
	 * 2.药盒装配
	 */
	/**获取订单信息
	 * @param pageSize
	 * @param pageNo
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean getCasOrderInfoList(int pageSize, int pageNo,Map<String,String> map);
	//保存药盒订单
	public boolean saveCassetteOrderInfo(CassetteOrderInfo casordinfo);
	public boolean saveCassetteOrderDetail(CassetteOrderDetail cod);
	
	//修改订单
	public boolean updateCassetteOrderInfo(CassetteOrderInfo cassetteOrderInfo);
	//删除订单
	public boolean delCassetteOrderInfo(CassetteOrderInfo cassetteOrderInfo);
	//获取药盒订单明细
	@SuppressWarnings("unchecked")
	public PageBean getCassetteOrderDetail(int pageSize, int pageNo,String id);
	//导入excel表格
	public boolean saveExcel(CassetteOrderDetail cod);
	
	//导入excel表格
	public boolean saveAsmExcel(YhCassetteAssembleDetail cad);
	
	public CassetteOrderInfo getCasOrderDetailByOrderNo(String orderNo);
	//修改订单明细
	public boolean updateCassetteOrderDetail(CassetteOrderDetail cod);
	//添加订单明细药品
	public boolean addCassetteOrderDetail(CassetteOrderDetail cod);
	//删除订单明细
	public boolean delCassetteOrderDetail(CassetteOrderDetail cod);
	
	@SuppressWarnings("unchecked")
	public PageBean confirmCassetteOrderInfo(int reqId, String empId);
	@SuppressWarnings("unchecked")
	public PageBean cancleOrder(int reqId, String empId);
	@SuppressWarnings("unchecked")
	public PageBean cancleDetail(int reqId,String id);
	//装配单取消审核
	@SuppressWarnings("unchecked")
	public PageBean disConfirm(int asmId, String empId);
	@SuppressWarnings("unchecked")
	public PageBean confirmAssemble(int reqId, String empId);
	@SuppressWarnings("unchecked")
	public PageBean checkCassetteOrderDetail(String code, String id);
	/**
	 * 获取药盒装配详情
	 * @param limit
	 * @param start
	 * @param map
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean getCassetteAssembleInfo(int limit, int start, Map<String, String> map);
	/**
	 * 获取装配单明细
	 * @param limit
	 * @param start
	 * @param id
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean getCassetteAssembleDetail(int limit, int start, String id);
	
	/**
	 * 根据订单保存生成装配单详情
	 * @param ycai
	 */
	public boolean saveCassetteAssembleInfo(YhCassetteAssembleInfo ycai);
	
	//通过订单号获取可装配的订单详情数量
	public List<Integer> getCasOrderDetail(Integer reqId);
	public List<Integer> getCassetteOrderDetailItemId(Integer reqId);
	
	
	public CassetteOrderDetail getCasOrderDetailById(Integer reqId,Integer ItemId);
	
	public YhDruginfo getDrugInfoByCode(String drugCode);
	
	public boolean saveCassetteAssembleDetail(YhCassetteAssembleDetail ycad);
	
	public boolean delCasAsmInfo(YhCassetteAssembleInfo ycai);
	
	public List<Integer> getCasAsmDetailSize(Integer id);
	
	public YhCassetteAssembleDetail getCasAsmByItemId(Integer asmId,Integer itemId);
	public boolean updateAsmDetail(YhCassetteAssembleDetail ycad);
	@SuppressWarnings("unchecked")
	public PageBean getCheckOrderDetail(String id);
	
	//导出Excel
	
	public List<Object[]> getexportExcelAssemble( String id);
	public List<Object[]> getExportCasExcelOrder( String id);
	
	public List<Object[]> getexportExcelOrder( String id);
	/**
	 * Tab END
	 */
	
	
	/**
	 * Arron
	 * 1.零件出库
	 * 2.零件入库
	 */
	/**
	 * 获取零件入库表
	 * @param limit
	 * @param start
	 * @param map
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean getYhPartVoucherIn(int limit, int start,
			Map<String, String> map);

	/**
	 * 保存零件入库表
	 * @param yhpvi
	 * @return
	 */
	public boolean saveYhPartVoucherIn(YhPartVoucherInfo yhpvi);

	/**
	 * 修改零件入库表
	 * @param yhpvi
	 * @return
	 */
	public boolean updateYhPartVoucherIn(YhPartVoucherInfo yhpvi);

	/**
	 * 删除零件入库表
	 * @param yhpvi
	 * @return
	 */
	public boolean delYhPartVoucherIn(YhPartVoucherInfo yhpvi);

	/**
	 * 查询零件入库详信息
	 * @param limit
	 * @param start
	 * @param map
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean queryYhPartVoucherDetailIn(int limit, int start,
			Map<String, Integer> map);
	
	/**
	 * 保存零件入库详信息
	 * @param yhpvd
	 * @return
	 */
	public boolean saveYhPartVoucherDetailIn(YhPartVoucherDetail yhpvd);

	/**
	 * 删除零件入库详信息
	 * @param yhpvd
	 * @return
	 */
	public boolean delYhPartVoucherDetailIn(YhPartVoucherDetail yhpvd);
	
	/**
	 * 确认零件入库存储过程
	 * @param partVoucherId
	 * @param empId
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean affirmYhPartVoucherInId(Integer partVoucherId, String empId);
	
	/**
	 * 确认零件出库存储过程
	 * @param partVoucherId
	 * @param empId
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean affirmYhPartVoucherOutId(Integer partVoucherId, String empId);
	/**
	 * 获取零件出库表
	 * @param limit
	 * @param start
	 * @param map
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean getYhPartVoucherOut(int limit, int start,
			Map<String, String> map);
	
	/**
	 * 获取零件可出库数量
	 * @param map
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean getYhPartAcctDetailAcctQty(Map<String, String> map);
	
	/**
	 * 零件查重
	 * @param map
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean getYhSaveRepeat(Map<String, Object> map);
	
	/**
	 * 零件库存查询
	 * @param start 
	 * @param limit 
	 * @param map
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean getYhPartInventoryQuery(int limit, int start, Map<String, Object> map);
	
	/**
	 * 零件库存明细查询
	 * @param start 
	 * @param limit 
	 * @param map
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean getYhPartInventoryQueryDetail(int limit, int start, Map<String, Object> map);
	
	/**
	 * 查询采购订单ByID
	 * @param limit
	 * @param start
	 * @param map
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean queryYhPartPurchaseInfoByID(int limit, int start,
			Map<String, Object> map);
	
	/**
	 * 批量导入零件入库
	 * @param pvId 
	 * @param id
	 */
	public Object inputYhPartVoucherDetailIn(int pvId, String id);
	
	/**
	 * 修改零件入库详信息
	 * @param yhpvd
	 * @return
	 */
	public boolean updateYhPartVoucherDetailIn(YhPartVoucherDetail yhpvd);

	/**
	 * 导出库存EXCEL
	 * @param limit
	 * @param start
	 * @param map
	 * @return
	 */
	public ArrayList<Object[]> getYhPartInventoryQueryArr(int limit, int start,
			Map<String, Object> map);
	
	/**
	 * 查询零件规格（级联）
	 * @param limit
	 * @param start
	 * @param map
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean queryYhPartGGType(int limit, int start,
			Map<String, Object> map);
	
	/**
	 * 导出库存明细EXCEL
	 * @param limit
	 * @param start
	 * @param map
	 * @return
	 */
	public ArrayList<Object[]> getYhPartInventoryQueryDetailArr(int limit,
			int start, Map<String, Object> map);
	/**
	 * Arron END
	 */
	
	
	/**
	 * Bridge
	 * 1.药盒入库
	 * 2.药盒出库
	 */
	@SuppressWarnings("unchecked")
	public PageBean getCasVoucherInList(int limit, int start ,String hosp_code,String acct_type,String voucher_bdate,String voucher_edate,String store_type,String confirm_flag);
	
	//查询药盒入库详细信息
	@SuppressWarnings("unchecked")
	public PageBean getCasVoucherIDetailn(int limit, int start,Map<String, Integer> map);
	
	@SuppressWarnings("unchecked")
	public PageBean getCasVoucherDetaiAll(int limit, int start,Map<String,String> map);
		
	public boolean saveYhCasVoucherIn(YhCassetteVoucherInfo ycvi);
	
	@SuppressWarnings("unchecked")
	public PageBean saveYhCasVoucherOut(final Integer voucherId, final String orderNo,final String acctType);
	
	public boolean updateYhCasVoucherIn(YhCassetteVoucherInfo ycvi);
	
	public boolean delYhCasVoucherIn(YhCassetteVoucherInfo ycvi);
	
	
	//添加药盒
	@SuppressWarnings("unchecked")
	public PageBean updateYhCasVoucherDetail(final Integer voucherId, final String casId,final String acctType);
	//删除药盒 delYhCasDetailIn
	public boolean delYhCasDetailIn(YhCassetteVoucherDetail ycvd);
	
	//根据出库单ID获取出库单详细列表
	@SuppressWarnings("unchecked")
	public PageBean getYhCassetteVoucherDetailListByVoucherId(final String voucherID);
	
	//根据出库单ID和药盒ID获取出库单详细项
	public List<Object[]> getYhCassetteVoucherDetailByVoucherIdAndCasId(final String voucherID, final String casID);
	
	//确认药盒入库单
	@SuppressWarnings("unchecked")
	public PageBean execProcCasConfirm(Integer voucherId, String empId,String storeType); 
	
	@SuppressWarnings("unchecked")
	public PageBean getCasVoucherOrderNo(int limit, int start ,String acct_type,String confirm_bdate,String confirm_edate,String confirm_flag);

	@SuppressWarnings("unchecked")
	public PageBean getCasVoucherOutList(int limit, int start ,String acct_type,String hosp_code,String confirm_bdate,String confirm_edate,String store_type,String confirm_flag);

	public boolean updateYhCasVoucherOut(YhCassetteVoucherInfo ycvi);
	
	@SuppressWarnings("unchecked")
	public PageBean getCasVoucherOrderOutList(int limit, int start ,String acct_type,String confirm_bdate,String confirm_edate,String confirm_flag);

	//确认药盒出库单
	@SuppressWarnings("unchecked")
	public PageBean execProcCasOutConfirm(Integer voucherId, String empId); 
	
	//获得可出库订单
	@SuppressWarnings("unchecked")
	public PageBean getYhCassetteShipOrderList(final int pageSize, final int pageNo);
	
	//获得药盒订单
	@SuppressWarnings("unchecked")
	public PageBean getCasPurchaseInfoApprovedList(final int pageSize, final int pageNo);
	
	public boolean saveCassetteVoucherDetailFromExcel(YhCassetteVoucherDetail ycvd);
	
	@SuppressWarnings("unchecked")
	public PageBean getYhCassetteVoucherDetailOutFreeList(final int pageSize, final int pageNo,String vane,String casCode,String storeType);
	
	@SuppressWarnings("unchecked")
	public PageBean addYhCasVoucherDetailOtherOut(int voucher_id,String cas_id);
	
	public List<Object[]> getYhCassetteInventoryForExcel(final Map<String, String> conditions);
	
	@SuppressWarnings("unchecked")
	public PageBean getCasVoucherDetailOut(int pageSize, int pageNo,Map<String, Integer> map);
	
	//取消药盒出库单
	@SuppressWarnings("unchecked")
	public PageBean execProcCasOutConfirmCancel(Integer voucherId, String empId); 
	
	
	//*************************************药盒库存**************************************************
	
	/**
	 * 医院信息查询
	 */
	@SuppressWarnings("unchecked")
	public PageBean getHospMachineDetailsService(Map<String, String> map);
	
	/**
	 * 医院已有药盒
	 */
	@SuppressWarnings("unchecked")
	public PageBean getHospCassetteDetailsService(int limit, int start,String hosp_code);
	
	/**
	 * 药盒发放记录
	 */
	@SuppressWarnings("unchecked")
	public PageBean getSendCasListService(int pageSize, int pageNo,String hosp_code,String date_start,String date_end);

	
	
	/**
	 *获取订单详情
	 */
	@SuppressWarnings("unchecked")
	public PageBean getOrderDetailList(int limit, int start,
			Map<String, Object> map);

	@SuppressWarnings("unchecked")
	public PageBean getYhCasInventoryQuery(int limit, int start,
			Map<String, String> map);
	@SuppressWarnings("unchecked")
	public PageBean getYhCasInventoryQueryDetail(int limit, int start,
			Map<String, String> map);
	public ArrayList<Object[]> getYhCasInventoryQueryDetailExcel(int limit,
			int start, Map<String, Object> map);
	public ArrayList<Object[]> getYhCasInventoryQueryArr(final int pageSize,
			final int pageNo, final Map<String, Object> map);
	
	//药盒订单
	//订单复制
	
	//导出excel
	public List<Object[]> getExportExcelOrderInfo(final Map<String, String> conditions);

	// 执行确认发货单存储过程
	@SuppressWarnings("unchecked")
	public PageBean execCasOrderDetailCopy(final String orderNo,final String casCode, final int reqId);
	
	//药盒发货
	public List<Object[]> getYhCasShipDetailForExcel(final Map<String, String> conditions);
	
	//零件出入库汇总
	@SuppressWarnings("unchecked")
	public PageBean getCasPartInOutCollectList(int pageSize, int pageNo,Map<String, String> map);
	
	//药盒装配汇总
	@SuppressWarnings("unchecked")
	public PageBean getCasAsmCollectList(int pageSize, int pageNo,Map<String, String> map);
	
	//零件出入库汇总Excel
	public List<Object[]> getCasPartInOutCollectListForExcel(final Map<String, String> conditions);
	
	//药盒装配汇总明细
	@SuppressWarnings("unchecked")
	public PageBean getCasAsmCollectDetail(int pageSize, int pageNo,Map<String, String> map);
	
	//药盒装配汇总明细
	public List<Object[]> getCasAsmCollectListForExcel(final Map<String, String> conditions);
	
	//药盒装配汇总明细
	@SuppressWarnings("unchecked")
	public PageBean getCasVoucherOutOrderNo(Map<String, Object> map);
	
	//药盒发货信息
	public List<Object[]> getCassetteShipForEmail(String id);
	
	public String getEmpByShipInfo(final String id);
	/**
	 * Bridge END
	 */
	/**
	 * Pumbaa
	 * 药盒发货
	 */
	// 获得药盒发货单列表(分页+条件)
	@SuppressWarnings("unchecked")
	public PageBean getYhCassetteShipInfoPage(final int pageSize, final int pageNo,final Map<String, String> conditions);

	// 根据主键获取唯一记录
	public YhCassetteShipInfo getYhCassetteShipInfoByShipid(String shipID);
	
	// 增加药盒发货单
	public boolean saveYhCassetteShipInfo(YhCassetteShipInfo si);

	// 修改药盒发货单
	public boolean updateYhCassetteShipInfo(YhCassetteShipInfo si);

	// 删除药盒发货单
	public boolean delYhCassetteShipInfo(YhCassetteShipInfo si);
	
	// 获取药盒发货单详细
	@SuppressWarnings("unchecked")
	public PageBean getYhCassetteShipDetailListByShipId(final String shipID);
	
	// 根据发货单ID获得订单药盒详细
	public List<Object[]> getYhCassetteOrderDetailListByShipId(final String shipID);
	
	// 增加药盒发货单详细项
	public boolean saveYhCassetteShipDetail(YhCassetteShipDetail sd);
	
	// 修改药盒发货单详细项的发货状态
	public boolean updateYhCassetteShipDetail(final Map<String, String> params);

	// 删除药盒发货单详细项
	public boolean delYhCassetteShipDetail(YhCassetteShipDetail sd);
	
	//批量删除药盒发货单详细项
	public Integer delYhCassetteShipDetail(final String shipID);
	
	// 获取将要发货订单信息列表
	@SuppressWarnings("unchecked")
	public PageBean getOrderSummaryToShipList();
	
	// 根据医院获取出库单ID列表
	@SuppressWarnings("unchecked")
	public PageBean getVoucherIdListByAgencyId(final String agencyID);
	
	// 执行确认发货单存储过程
	public List<Object[]> execProcShipConfirm(final String shipID, final String empcode);
	
	//医院发货汇总明细
	@SuppressWarnings("unchecked")
	public PageBean getYhCassetteHospShipLogPage(final int pageSize, final int pageNo,final Map<String, String> conditions);
	
	//医院发货汇总明细导出Excel
	public List<Object[]> getYhCassetteHospShipLogForExcel(final Map<String, String> conditions);
	/**
	 * Pumbaa END
	 */
	// 添加开票通知
	public void saveCasInvoiceNotice(YhCassetteInvoice yci);
	
	public void cancleCasInvoiceNotice(Integer invoiceId);
	//获取订单待开票数据
	@SuppressWarnings("unchecked")
	public PageBean getFeeCas( int pageSize,  int pageNo, Map<String, String> conditions);
	
	// 回款确认
	public void saveYHRemit(FYRemitClaim claim);
	
	public void cancleAcct(Integer claimId);
	
	//付费药盒明细导出Excel
	public List<Object[]> getFeeYhForExcel(Map<String, String> conditions);
	//导出发货明细
	public List<Object[]> getexportExcelShipDetail(Map<String, String> conditions);
	
	//判断是否含有零件规格
	public Integer getPartSpecCount(String partspec);
	//判断是否超过警戒值
	public Integer getHospCasLimit(final String hospcode);
	//取消产品药盒匹配
	@SuppressWarnings("unchecked")
	public PageBean cancleCassetteOrderDetail(String code, String id);
}
