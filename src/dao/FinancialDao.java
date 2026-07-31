package dao;


import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

import financial.AttendanceDetail;
import financial.AttendanceRecord;
import financial.BookHotel;
import financial.FYRemitAcct;
import financial.FYRemitClaim;

import util.PageBean;

public interface FinancialDao
{
	
	// 获得机票信息
	public List<Object[]>getExcelTicketInfo(Map<String, String> map);
	// 获得机票信息列表(分页)
	@SuppressWarnings("unchecked")
	public PageBean getTicketInfo( int pageSize,  int pageNo,  Map<String, String> map);
	
	@SuppressWarnings("unchecked")
	public PageBean getAttendanceRecord(int pageSize, int pageNo);
	//获取分页查询  回款列表
	@SuppressWarnings("unchecked")
	public PageBean getRemitAcctRecord(int pageSize, int pageNo,Map<String, String> map);
	//根据主键获取回款对象
	public FYRemitAcct getRemitAcct(int remitId);
	
	//根据交易时间获取回款对象
	public FYRemitAcct getRemitAcctByPayTime(String payTime,String acct,BigDecimal inAmount,String remark);
	
	//撤销回款确认
	public Integer updateClaim(final Integer claimId);
	
	//根据主键获取回款认领对象
	public FYRemitClaim getRemitClaim(int claimId);
	//获取分页查询  回款认证列表
	@SuppressWarnings("unchecked")
	public PageBean getRemitClaimRecord(int pageSize, int pageNo,int remitId);
	
	public void saveAttendance(AttendanceRecord record);
	//保存回款信息
	public void saveOrUpateRemitAcct(FYRemitAcct record);
	
	//删除回款信息
	public Boolean deleteRemitAcct(int remitId);
	
	//删除回款认领信息
	public void deleteRemitClaim(FYRemitClaim claim);
	//保存回款认领信息
	public void saveOrUpateRemitClaim(FYRemitClaim claim);
	
	public void updateAttendance(AttendanceRecord record);
	
	public void delAttendance(AttendanceRecord record);
	
	public boolean delAllRecord();
	
	public boolean saveAttendanceDetail(String empCode);
	//保存回款认证信息
	public void saveClaim(FYRemitClaim claim);
	
	public void insertAttendanceDetail(AttendanceDetail detail);
	
	public void updateAttendanceDetail(AttendanceDetail detail);
	
	public boolean delAttendanceDetail(int id);
	
	public boolean delAllDetail();
	
	@SuppressWarnings("unchecked")
	public PageBean getAttendanceDetail(int pageSize, int pageNo, String empCode);
	
	// 查询代理商耗材
	public List<Object[]> rptMSByClientRpt(final Map<String, String> map);
	
	// 酒店预定
	@SuppressWarnings("unchecked")
	public PageBean getBookHotelList(int pageSize, int pageNo,
			Map<String, String> map);
	
	public boolean updateBookHotelCheck(BookHotel bh);
	
	public boolean cancelBookHotelCheck(BookHotel bh);
	
	public String getWeiChatNo(String code);
	
}
