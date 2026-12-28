export const detail = {
'web-development':{benefit:'Help visitors find information and complete enquiries across devices.',output:'Responsive page templates, an integrated content workflow and launch documentation.',notes:['Pages organized around customer tasks and clear navigation.','Interactive portals tailored to recurring business processes.','Connect publishing workflows with the tools your team uses.']},
'software-development':{benefit:'Reduce manual handoffs and make operational information easier to find.',output:'A documented application, tested workflows and an operating handover.',notes:['Model specialized processes in a dedicated application.','Replace repetitive handoffs with defined task flows.','Present operational measures in shared reporting views.']},
'mobile-development':{benefit:'Give customers convenient access to essential tasks on the move.',output:'A tested mobile build, platform release plan and maintenance handover.',notes:['Evaluate shared code and native approaches against product needs.','Use device capabilities where they support the user journey.','Plan updates around platform changes and product feedback.']},
'android-development':{benefit:'Reach Android users with layouts suited to a range of devices.',output:'Android builds, compatibility findings and release materials.',notes:['Adapt layouts for compact phones and larger screens.','Plan notifications and device features around user needs.','Test representative devices and Android versions.']},
'ios-development':{benefit:'Deliver familiar interactions for iPhone and iPad users.',output:'An iOS build, device test findings and App Store release materials.',notes:['Use platform conventions to structure navigation and controls.','Integrate relevant Apple device capabilities.','Review text scaling, interaction labels and contrast.']},
'cloud-computing':{benefit:'Plan capacity and operating costs as application demand changes.',output:'An infrastructure plan, migration checklist and operational handover.',notes:['Map dependencies and sequence workload moves.','Choose hosting patterns around application requirements.','Plan capacity changes and document operating responsibilities.']},
'ai-machine-learning':{benefit:'Evaluate where data-assisted workflows can save time and improve decisions.',output:'An evaluated prototype and a documented plan for integration.',notes:['Explore extracting structured information from documents.','Prototype conversational interfaces for bounded tasks.','Compare predictive approaches against agreed evaluation measures.']},
'ui-ux-design':{benefit:'Make important tasks easier to understand and complete.',output:'Research findings, a design library and an interactive prototype.',notes:['Identify user goals and friction through interviews and observation.','Explore navigation and interactions before implementation.','Document reusable components and interaction patterns.']},
'ecommerce-development':{benefit:'Connect product discovery with a clearer order journey.',output:'Storefront templates, integrated order flows and launch guidance.',notes:['Organize products with useful categories and search.','Design cart and checkout steps around shopper needs.','Connect order information with operational workflows.']},
'crm-erp-development':{benefit:'Bring customer and operational information into a shared workflow.',output:'Configured business modules, reporting views and training materials.',notes:['Track customer relationships and sales stages.','Map stock and operational processes to business needs.','Create reporting views for decisions and team reviews.']}
};

export const relatedServices = {
 'web-development':['ui-ux-design','ecommerce-development','software-development','cloud-computing'],
 'software-development':['crm-erp-development','cloud-computing','web-development','ai-machine-learning'],
 'mobile-development':['android-development','ios-development','ui-ux-design','software-development'],
 'android-development':['mobile-development','ios-development','ui-ux-design','software-development'],
 'ios-development':['mobile-development','android-development','ui-ux-design','software-development'],
 'cloud-computing':['software-development','web-development','ai-machine-learning','crm-erp-development'],
 'ai-machine-learning':['software-development','cloud-computing','crm-erp-development','ui-ux-design'],
 'ui-ux-design':['web-development','mobile-development','ecommerce-development','android-development'],
 'ecommerce-development':['web-development','ui-ux-design','crm-erp-development','cloud-computing'],
 'crm-erp-development':['software-development','web-development','ai-machine-learning','cloud-computing']
};
export const relatedProjects = {
 'web-development':'retail-commerce-hub',
 'software-development':'operations-workspace',
 'mobile-development':'mobile-learning',
 'android-development':'mobile-learning',
 'ios-development':'mobile-learning',
 'ecommerce-development':'retail-commerce-hub',
 'crm-erp-development':'operations-workspace',
 'cloud-computing':'cloud-platform-plan',
 'ai-machine-learning':'document-workflow-assistant',
 'ui-ux-design':'service-journey-design'
};
