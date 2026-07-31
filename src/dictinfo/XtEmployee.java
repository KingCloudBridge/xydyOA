package dictinfo;

import java.util.Date;

public class XtEmployee implements java.io.Serializable
{
	private static final long	serialVersionUID	= 1L;
	private String code;
	private String name;
	private String py_code;
	private String deleted_flag;
	private String attendance_flag;
	private String region;
	private String gender;
	private String position; 
	private String report_to;
	private Date entry_date;
	private String dept_code;
	private String id_card_no;
	private String month_of_birth;
	private String trial_expiration_date;
	private String census_register;
	private String social_insurance_location;
	private String highest_education_degree;
	private String audit_level;
	private String certificate_gained;
	private String contact_mobile_phone;
	private String contact_weichat_no;
	private String contact_email;
	private Integer contract_copies;
	private String contract_has_confidentiality_agreement;
	private String contract_type;
	private Date contract_expiration_date;
	private String contract_no1;
	private String contract_no2;
	private String contract_no3;
	private String entryinfo_has_personal_infomation;
	private String entryinfo_has_photo;
	private String entryinfo_has_residence_booklet;
	private String entryinfo_has_id_card;
	private String entryinfo_has_graduation_certificate;
	private String entryinfo_has_employee_booklet;
	private String entryinfo_has_dimission_certificate;
	private String entryinfo_has_trainee_agreement;
	private Date notebook_receive_date;
	private String notebook_brand;
	private String notebook_model;
	private String asset_desktop_computer;
	private String asset_notebook;
	private String asset_mobile_network_card;
	private String asset_mobile_hdd;
	private String asset_mobile_phone;
	private String asset_business_card;
	private String asset_social_insurance_and_accumulation_fund_info;
	
	
	
	private String roleId;
	
	public XtEmployee()
	{
		super();
	}

	public String getCode()
	{
		return code;
	}

	public void setCode(String code)
	{
		this.code = code;
	}

	public String getName()
	{
		return name;
	}

	public void setName(String name)
	{
		this.name = name;
	}

	public String getPy_code()
	{
		return py_code;
	}

	public void setPy_code(String pyCode)
	{
		py_code = pyCode;
	}

	public String getDeleted_flag()
	{
		return deleted_flag;
	}

	public void setDeleted_flag(String deletedFlag)
	{
		deleted_flag = deletedFlag;
	}

	public String getAttendance_flag()
	{
		return attendance_flag;
	}

	public void setAttendance_flag(String attendanceFlag)
	{
		attendance_flag = attendanceFlag;
	}

	public String getRegion()
	{
		return region;
	}

	public void setRegion(String region)
	{
		this.region = region;
	}

	public String getGender()
	{
		return gender;
	}

	public void setGender(String gender)
	{
		this.gender = gender;
	}

	public String getPosition()
	{
		return position;
	}

	public void setPosition(String position)
	{
		this.position = position;
	}

	public String getReport_to()
	{
		return report_to;
	}

	public void setReport_to(String reportTo)
	{
		report_to = reportTo;
	}

	public Date getEntry_date()
	{
		return entry_date;
	}

	public void setEntry_date(Date entryDate)
	{
		entry_date = entryDate;
	}

	public String getDept_code()
	{
		return dept_code;
	}

	public void setDept_code(String deptCode)
	{
		dept_code = deptCode;
	}

	public String getId_card_no()
	{
		return id_card_no;
	}

	public void setId_card_no(String idCardNo)
	{
		id_card_no = idCardNo;
	}

	public String getMonth_of_birth()
	{
		return month_of_birth;
	}

	public void setMonth_of_birth(String monthOfBirth)
	{
		month_of_birth = monthOfBirth;
	}

	public String getTrial_expiration_date()
	{
		return trial_expiration_date;
	}

	public void setTrial_expiration_date(String trialExpirationDate)
	{
		trial_expiration_date = trialExpirationDate;
	}

	public String getCensus_register()
	{
		return census_register;
	}

	public void setCensus_register(String censusRegister)
	{
		census_register = censusRegister;
	}

	public String getSocial_insurance_location()
	{
		return social_insurance_location;
	}

	public void setSocial_insurance_location(String socialInsuranceLocation)
	{
		social_insurance_location = socialInsuranceLocation;
	}

	public String getHighest_education_degree()
	{
		return highest_education_degree;
	}

	public void setHighest_education_degree(String highestEducationDegree)
	{
		highest_education_degree = highestEducationDegree;
	}

	public String getAudit_level()
	{
		return audit_level;
	}

	public void setAudit_level(String auditLevel)
	{
		audit_level = auditLevel;
	}

	public String getCertificate_gained()
	{
		return certificate_gained;
	}

	public void setCertificate_gained(String certificateGained)
	{
		certificate_gained = certificateGained;
	}

	public String getContact_mobile_phone()
	{
		return contact_mobile_phone;
	}

	public void setContact_mobile_phone(String contactMobilePhone)
	{
		contact_mobile_phone = contactMobilePhone;
	}

	public String getContact_weichat_no()
	{
		return contact_weichat_no;
	}

	public void setContact_weichat_no(String contactWeichatNo)
	{
		contact_weichat_no = contactWeichatNo;
	}

	public String getContact_email()
	{
		return contact_email;
	}

	public void setContact_email(String contactEmail)
	{
		contact_email = contactEmail;
	}

	public Integer getContract_copies()
	{
		return contract_copies;
	}

	public void setContract_copies(Integer contractCopies)
	{
		contract_copies = contractCopies;
	}

	public String getContract_has_confidentiality_agreement()
	{
		return contract_has_confidentiality_agreement;
	}

	public void setContract_has_confidentiality_agreement(
			String contractHasConfidentialityAgreement)
	{
		contract_has_confidentiality_agreement = contractHasConfidentialityAgreement;
	}

	public String getContract_type()
	{
		return contract_type;
	}

	public void setContract_type(String contractType)
	{
		contract_type = contractType;
	}

	public Date getContract_expiration_date()
	{
		return contract_expiration_date;
	}

	public void setContract_expiration_date(Date contractExpirationDate)
	{
		contract_expiration_date = contractExpirationDate;
	}

	public String getContract_no1()
	{
		return contract_no1;
	}

	public void setContract_no1(String contractNo1)
	{
		contract_no1 = contractNo1;
	}

	public String getContract_no2()
	{
		return contract_no2;
	}

	public void setContract_no2(String contractNo2)
	{
		contract_no2 = contractNo2;
	}

	public String getContract_no3()
	{
		return contract_no3;
	}

	public void setContract_no3(String contractNo3)
	{
		contract_no3 = contractNo3;
	}

	public String getEntryinfo_has_personal_infomation()
	{
		return entryinfo_has_personal_infomation;
	}

	public void setEntryinfo_has_personal_infomation(
			String entryinfoHasPersonalInfomation)
	{
		entryinfo_has_personal_infomation = entryinfoHasPersonalInfomation;
	}

	public String getEntryinfo_has_photo()
	{
		return entryinfo_has_photo;
	}

	public void setEntryinfo_has_photo(String entryinfoHasPhoto)
	{
		entryinfo_has_photo = entryinfoHasPhoto;
	}

	public String getEntryinfo_has_residence_booklet()
	{
		return entryinfo_has_residence_booklet;
	}

	public void setEntryinfo_has_residence_booklet(
			String entryinfoHasResidenceBooklet)
	{
		entryinfo_has_residence_booklet = entryinfoHasResidenceBooklet;
	}

	public String getEntryinfo_has_id_card()
	{
		return entryinfo_has_id_card;
	}

	public void setEntryinfo_has_id_card(String entryinfoHasIdCard)
	{
		entryinfo_has_id_card = entryinfoHasIdCard;
	}

	public String getEntryinfo_has_graduation_certificate()
	{
		return entryinfo_has_graduation_certificate;
	}

	public void setEntryinfo_has_graduation_certificate(
			String entryinfoHasGraduationCertificate)
	{
		entryinfo_has_graduation_certificate = entryinfoHasGraduationCertificate;
	}

	public String getEntryinfo_has_employee_booklet()
	{
		return entryinfo_has_employee_booklet;
	}

	public void setEntryinfo_has_employee_booklet(String entryinfoHasEmployeeBooklet)
	{
		entryinfo_has_employee_booklet = entryinfoHasEmployeeBooklet;
	}

	public String getEntryinfo_has_dimission_certificate()
	{
		return entryinfo_has_dimission_certificate;
	}

	public void setEntryinfo_has_dimission_certificate(
			String entryinfoHasDimissionCertificate)
	{
		entryinfo_has_dimission_certificate = entryinfoHasDimissionCertificate;
	}

	public String getEntryinfo_has_trainee_agreement()
	{
		return entryinfo_has_trainee_agreement;
	}

	public void setEntryinfo_has_trainee_agreement(
			String entryinfoHasTraineeAgreement)
	{
		entryinfo_has_trainee_agreement = entryinfoHasTraineeAgreement;
	}

	public Date getNotebook_receive_date()
	{
		return notebook_receive_date;
	}

	public void setNotebook_receive_date(Date notebookReceiveDate)
	{
		notebook_receive_date = notebookReceiveDate;
	}

	public String getNotebook_brand()
	{
		return notebook_brand;
	}

	public void setNotebook_brand(String notebookBrand)
	{
		notebook_brand = notebookBrand;
	}

	public String getNotebook_model()
	{
		return notebook_model;
	}

	public void setNotebook_model(String notebookModel)
	{
		notebook_model = notebookModel;
	}

	public String getAsset_desktop_computer()
	{
		return asset_desktop_computer;
	}

	public void setAsset_desktop_computer(String assetDesktopComputer)
	{
		asset_desktop_computer = assetDesktopComputer;
	}

	public String getAsset_notebook()
	{
		return asset_notebook;
	}

	public void setAsset_notebook(String assetNotebook)
	{
		asset_notebook = assetNotebook;
	}

	public String getAsset_mobile_network_card()
	{
		return asset_mobile_network_card;
	}

	public void setAsset_mobile_network_card(String assetMobileNetworkCard)
	{
		asset_mobile_network_card = assetMobileNetworkCard;
	}

	public String getAsset_mobile_hdd()
	{
		return asset_mobile_hdd;
	}

	public void setAsset_mobile_hdd(String assetMobileHdd)
	{
		asset_mobile_hdd = assetMobileHdd;
	}

	public String getAsset_mobile_phone()
	{
		return asset_mobile_phone;
	}

	public void setAsset_mobile_phone(String assetMobilePhone)
	{
		asset_mobile_phone = assetMobilePhone;
	}

	public String getAsset_business_card()
	{
		return asset_business_card;
	}

	public void setAsset_business_card(String assetBusinessCard)
	{
		asset_business_card = assetBusinessCard;
	}

	public String getAsset_social_insurance_and_accumulation_fund_info()
	{
		return asset_social_insurance_and_accumulation_fund_info;
	}

	public void setAsset_social_insurance_and_accumulation_fund_info(
			String assetSocialInsuranceAndAccumulationFundInfo)
	{
		asset_social_insurance_and_accumulation_fund_info = assetSocialInsuranceAndAccumulationFundInfo;
	}

	public String getRoleId()
	{
		return roleId;
	}

	public void setRoleId(String roleId)
	{
		this.roleId = roleId;
	}



	
	
	
}