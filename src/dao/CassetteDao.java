package dao;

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

public interface CassetteDao {
	/**
	 * Tab 1.订单处理 2.药盒装配
	 */
	// 获取订单信息（分页）
	@SuppressWarnings("unchecked")
	public PageBean getCasOrderInfoList(int pageSize, int pageNo,
			Map<String, String> map);

	/**
	 * 保存订单信息
	 * 
	 * @param casordinfo
	 * @return
	 */
	public boolean saveCassetteOrderInfo(CassetteOrderInfo casordinfo);
	public boolean saveCassetteOrderDetail(CassetteOrderDetail cod);
	
	public boolean updateCassetteOrderInfo(CassetteOrderInfo cassetteOrderInfo);

	/**
	 * 
	 * @param cassetteOrderInfo
	 * @return
	 */
	public boolean delCassetteOrderInfo(CassetteOrderInfo cassetteOrderInfo);

	/**
	 * 
	 * @param pageSize
	 * @param pageNo
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean getCassetteOrderDetail(int pageSize, int pageNo,String id);
	/**
	 * 导入excel订单
	 * @param cod
	 */
	public boolean saveExcel(CassetteOrderDetail  cod);
	public boolean saveAsmExcel(YhCassetteAssembleDetail  cad);
	
	public boolean updateCassetteOrderDetail(CassetteOrderDetail cod);
	
	public boolean updateOrderDetailInvoiceIdByIds(int reqId,int itemId,int invoiceId);
	
	public boolean updateOrderDetailClaimIdByIds(int reqId,int itemId,int claimId);
	
	public boolean addCassetteOrderDetail(CassetteOrderDetail cod);
	
	public boolean delCassetteOrderDetail(CassetteOrderDetail cod);
	//药盒订单明细更新开票信息
	public Integer cancleDetailInvoiceId(Integer invoiceId);
	//药盒订单明细更新回款信息
	public Integer cancleDetailClaimId(Integer invoiceId);
	//删除开票信息
	public Integer delInvoice(Integer invoiceId);
	
	@SuppressWarnings("unchecked")
	public PageBean confirmCassetteOrderInfo(int reqId, String empId);
	@SuppressWarnings("unchecked")
	public PageBean confirmAssemble(int reqId, String empId);
	@SuppressWarnings("unchecked")
	public PageBean checkCassetteOrderDetail(String code, String id);
	
	@SuppressWarnings("unchecked")
	public PageBean cancleOrder(int reqId, String empId);
	@SuppressWarnings("unchecked")
	public PageBean cancleDetail(int reqId, String id);
	@SuppressWarnings("unchecked")
	public PageBean disConfirm(int asmId, String empId);

	
	@SuppressWarnings("unchecked")
	public PageBean getCassetteAssembleInfo(int pageSize, int pageNo, Map<String, String> map);
	
	@SuppressWarnings("unchecked")
	public PageBean getCassetteAssembleDetail(int pageSize, int pageNo, String id);
	@SuppressWarnings("unchecked")
	public PageBean getCheckOrderDetail(String id);
	//保存装配单详情
	public boolean saveCassetteAssembleInfo(YhCassetteAssembleInfo ycai);
	

	public List<Integer> getCasOrderDetail(Integer reqId);
	public List<Integer> getCassetteOrderDetailItemId(Integer reqId);
	
	
	public CassetteOrderDetail getCasOrderDetailById(Integer reqId, Integer itemId);
	
	public CassetteOrderInfo getCasOrderDetailByOrderNo(String orderNo);
	
	public YhDruginfo getDrugInfoByCode(String drugCode);
	

	public boolean saveCassetteAssembleDetail(YhCassetteAssembleDetail ycad);
	

	public boolean delCasAsmInfo(YhCassetteAssembleInfo ycai);
	

	public List<Integer> getCasAsmDetailSize(Integer id);
	

	public YhCassetteAssembleDetail getCasAsmByItemId(Integer asmId, Integer itemId);

	public boolean updateAsmDetail(YhCassetteAssembleDetail ycad);
	
	public List<Object[]> getexportExcelAssemble(String id);
	public List<Object[]> getExportCasExcelOrder(String id);
	
	public List<Object[]> getexportExcelOrder(String id);

	/**
	 * Tab END
	 */

	/**
	 * Arron 1.零件出库 2.零件入库
	 */
	/**
	 * 获取零件入库表
	 * 
	 * @param pageSize
	 * @param pageNo
	 * @param map
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean getYhPartVoucherIn(int pageSize, int pageNo,
			Map<String, String> map);

	/**
	 * 保存零件入库表
	 * 
	 * @param yhpvi
	 * @return
	 */
	public boolean saveYhPartVoucherIn(YhPartVoucherInfo yhpvi);

	/**
	 * 修改零件入库表
	 * 
	 * @param yhpvi
	 * @return
	 */
	public boolean updateYhPartVoucherIn(YhPartVoucherInfo yhpvi);

	/**
	 * 删除零件入库表
	 * 
	 * @param yhpvi
	 * @return
	 */
	public boolean delYhPartVoucherIn(YhPartVoucherInfo yhpvi);

	/**
	 * 查询零件入库详信息
	 * 
	 * @param pageSize
	 * @param pageNo
	 * @param map
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean queryYhPartVoucherDetailIn(int pageSize, int pageNo,
			Map<String, Integer> map);

	/**
	 * 保存零件入库详信息
	 * 
	 * @param yhpvd
	 * @return
	 */
	public boolean delYhPartVoucherDetailIn(YhPartVoucherDetail yhpvd);

	/**
	 * 删除零件入库详信息
	 * 
	 * @param yhpvd
	 * @return
	 */
	public boolean saveYhPartVoucherDetailIn(YhPartVoucherDetail yhpvd);

	/**
	 * 查询零件出库详信息
	 * 
	 * @param pageSize
	 * @param pageNo
	 * @param map
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean getYhPartVoucherOut(int pageSize, int pageNo,
			Map<String, String> map);
	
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
	 * @param pageNo 
	 * @param pageSize 
	 * @param map
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean getYhPartInventoryQuery(int pageSize, int pageNo, Map<String, Object> map);

	/**
	 * 零件库存明细查询
	 * @param pageNo 
	 * @param pageSize 
	 * @param map
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean getYhPartInventoryQueryDetail(int pageSize, int pageNo, Map<String, Object> map);

	/**
	 * 查询采购订单ByID
	 * @param pageSize
	 * @param pageNo
	 * @param map
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean queryYhPartPurchaseInfoByID(int pageSize, int pageNo,
			Map<String, Object> map);
	
	/**
	 * 批量导入零件入库
	 * @param pvId 
	 * @param id
	 * @return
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
	 * @param pageSize
	 * @param pageNo
	 * @param map
	 * @return
	 */
	public ArrayList<Object[]> getYhPartInventoryQueryArr(int pageSize,
			int pageNo, Map<String, Object> map);
	
	/**
	 * 查询零件规格（级联）
	 * @param pageSize
	 * @param pageNo
	 * @param map
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean queryYhPartGGType(int pageSize, int pageNo,
			Map<String, Object> map);

	/**
	 * 
	 * @param pageSize
	 * @param pageNo
	 * @param map
	 * @return
	 */
	public ArrayList<Object[]> getYhPartInventoryQueryDetailArr(int pageSize,
			int pageNo, Map<String, Object> map);
			
	/**
	 * Arron END
	 */

	
	/**
	 * Bridge 
	 */
	@SuppressWarnings("unchecked")
	public PageBean getCasVoucherInList(int limit, int start, String acct_type,String hosp_code,
			String voucher_bdate, String voucher_edate, String store_type,String confirm_flag);

	@SuppressWarnings("unchecked")
	public PageBean getCasVoucherIDetailn(int pageSize, int pageNo,
			Map<String, Integer> map);

	@SuppressWarnings("unchecked")
	public PageBean getCasVoucherDetaiAll(int limit, int start,Map<String, String> map);
	
	public boolean saveYhCasVoucherIn(YhCassetteVoucherInfo ycvi);
	
	@SuppressWarnings("unchecked")
	public PageBean saveYhCasVoucherOut(final Integer voucherId, final String orderNo,final String acctType);
	
	public Object addYhAssembleHospById(final Integer asmId,final String hospCode);
	
	public boolean updateYhCasVoucherIn(YhCassetteVoucherInfo ycvi);
	
	public boolean delYhCasVoucherIn(YhCassetteVoucherInfo ycvi);

	@SuppressWarnings("unchecked")
	public PageBean updateYhCasVoucherDetail(final Integer voucherId, final String casId,final String acctType);
	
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
	public PageBean getCasVoucherOrderNo(int limit, int start, String acct_type,
			String confirm_bdate, String confirm_edate, String confirm_flag);
	
	@SuppressWarnings("unchecked")
	public PageBean getCasVoucherOutList(int limit, int start, String acct_type,String hosp_code,
			String confirm_bdate, String confirm_edate,String store_type, String confirm_flag);
	
	public boolean updateYhCasVoucherOut(YhCassetteVoucherInfo ycvi);
	
	@SuppressWarnings("unchecked")
	public PageBean getCasVoucherOrderOutList(int limit, int start, String acct_type,
			String confirm_bdate, String confirm_edate, String confirm_flag);
	
	//确认药盒入库单
	@SuppressWarnings("unchecked")
	public PageBean execProcCasOutConfirm(Integer voucherId, String empId); 
	
	//获得可出库订单
	@SuppressWarnings("unchecked")
	public PageBean getYhCassetteShipOrderList(final int pageSize, final int pageNo);
	
	//获得已审批药盒订单
	@SuppressWarnings("unchecked")
	public PageBean getCasPurchaseInfoApprovedList(final int pageSize, final int pageNo);
	
	public boolean saveCassetteVoucherDetailFromExcel(YhCassetteVoucherDetail ycvd);
	
	@SuppressWarnings("unchecked")
	public PageBean getYhCassetteVoucherDetailOutFreeList(final int pageSize, final int pageNo,String vane,String casCode,String storeType);
	
	@SuppressWarnings("unchecked")
	public PageBean addYhCasVoucherDetailOtherOut(int voucher_id,String cas_id);
	
	@SuppressWarnings("unchecked")
	public PageBean getCasVoucherDetailOut(final int pageSize, final int pageNo,final Map<String, Integer> map);
	
	//确认药盒入库单
	@SuppressWarnings("unchecked")
	public PageBean execProcCasOutConfirmCancel(Integer voucherId, String empId); 
	
	//*************************药盒库存*****************************
	public List<Object[]> getYhCassetteInventoryForExcel(final Map<String, String> conditions);
	
	
	/**
	 * 医院信息查询
	 */
	@SuppressWarnings("unchecked")
	public PageBean getHospCassetteMachineDao(Map<String, String> map);
	
	/**
	 * 医院已有药盒
	 */
	@SuppressWarnings("unchecked")
	public PageBean getHospCassetteDetailsDao(final int limit,final  int start,final  String hospCode);
	
	/**
	 * 药盒发放记录
	 */
	@SuppressWarnings("unchecked")
	public PageBean getSendCasListDao(final int pageSize, final int pageNo,final  String hospCode,
			final String dateStart,final String dateEnd);

	/**
	 * 订单详情
	 */
	@SuppressWarnings("unchecked")
	public PageBean getOrderDetailDao(int pageSize, int pageNo,
			Map<String, Object> map);
	@SuppressWarnings("unchecked")
	public PageBean getYhCasInventoryQuery(int pageSize, int pageNo,
			Map<String, String> map);
	@SuppressWarnings("unchecked")
	public PageBean getYhCasInventoryQueryDetail(int pageSize, int pageNo,
			Map<String, String> map);
	public ArrayList<Object[]> getYhCasInventoryQueryDetailExcel(int pageSize,
			int pageNo, Map<String, Object> map);
	public ArrayList<Object[]> getYhCasInventoryQueryArr( int pageSize,
			 int pageNo,  Map<String, Object> map);
	
	//药盒订单
	
	//订单导出
	public List<Object[]> getExportExcelOrderInfo( Map<String, String> conditions);

	
	//订单复制
	@SuppressWarnings("unchecked")
	public PageBean execCasOrderDetailCopy( String orderNo,String casCode,int reqId);
	
	
	//药盒发货
	public List<Object[]> getYhCasShipDetailForExcel( Map<String, String> conditions);
	
	
	//零件出入库汇总
	@SuppressWarnings("unchecked")
	public PageBean getCasPartInOutCollectList(int pageSize, int pageNo,Map<String, String> map);
	
	//药盒装配汇总
	@SuppressWarnings("unchecked")
	public PageBean getCasAsmCollectList(int pageSize, int pageNo,Map<String, String> map);
	
	//零件出入库汇总for excel
	public List<Object[]> getCasPartInOutCollectListForExcel( Map<String, String> conditions);
	
	//药盒装配汇总明细
	@SuppressWarnings("unchecked")
	public PageBean getCasAsmCollectDetail(int pageSize, int pageNo,Map<String, String> map);
	
	//药盒装配汇总for excel
	public List<Object[]> getCasAsmCollectListForExcel( Map<String, String> conditions);
	
	//查找order_no
	@SuppressWarnings("unchecked")
	public PageBean getCasVoucherOutOrderNo(Map<String, Object> map);
	
	//药盒发货
	public List<Object[]> getCassetteShipForEmail(String id);
	
	public String getEmpByShipInfo( String id);
	/**
	 * Bridge  END
	 */
	

	/**
	 * Pumbaa 药盒发货
	 */
	// 获得药盒发货单列表(分页+条件)
	@SuppressWarnings("unchecked")
	public PageBean getYhCassetteShipInfoPage( int pageSize,  int pageNo, Map<String, String> conditions);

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
	public PageBean getYhCassetteShipDetailListByShipId( String shipID);
	
	// 根据发货单ID获得订单药盒详细
	public List<Object[]> getYhCassetteOrderDetailListByShipId( String shipID);
	
	// 增加药盒发货单详细项
	public boolean saveYhCassetteShipDetail(YhCassetteShipDetail sd);
	
	// 修改药盒发货单详细项的发货状态
	public boolean updateYhCassetteShipDetail( Map<String, String> params);

	// 删除药盒发货单详细项
	public boolean delYhCassetteShipDetail(YhCassetteShipDetail sd);
	
	//批量删除药盒发货单详细项
	public Integer delYhCassetteShipDetail( String shipID);
	
	// 获取将要发货订单信息列表
	@SuppressWarnings("unchecked")
	public PageBean getOrderSummaryToShipList();
	
	// 根据医院获取出库单ID列表
	@SuppressWarnings("unchecked")
	public PageBean getVoucherIdListByAgencyId( String agencyID);
	
	// 执行确认发货单存储过程
	public List<Object[]> execProcShipConfirm( String shipID,  String empcode);
	
	//医院发货汇总明细
	@SuppressWarnings("unchecked")
	public PageBean getYhCassetteHospShipLogPage( int pageSize,  int pageNo, Map<String, String> conditions);
	
	//医院发货汇总明细导出Excel
	public List<Object[]> getYhCassetteHospShipLogForExcel( Map<String, String> conditions);
	// 添加开票通知
	public void saveCasInvoiceNotice(YhCassetteInvoice yci);
	
	//医院发货汇总明细
	@SuppressWarnings("unchecked")
	public PageBean getFeeCas( int pageSize,  int pageNo, Map<String, String> conditions);
	
	public List<Object[]> getFeeYhForExcel(Map<String, String> conditions);
	//药盒发货导出Excel
	public List<Object[]> getExportExcelShipDetail(Map<String, String> conditions);
	//检查零件规格
	public Integer getPartSpecCount(String partspec);
	//检查零件规格
	public Integer getHospCasLimit(String hospcode);
	//取消成品检查
	@SuppressWarnings("unchecked")
	public PageBean cancleCassetteOrderDetail(String code, String id);
}