export interface CommitteeMember {
  name: string;
  affiliation: string;
}

export interface CommitteeGroup {
  title: string;
  members: CommitteeMember[];
  layout?: "single" | "wide";
}

export const committeeGroups: CommitteeGroup[] = [
  {
    title: "Honorary Chairs",
    layout: "single",
    members: [
      {
        name: "Carmen Z. Lamagna",
        affiliation: "American International University-Bangladesh, Bangladesh",
      },
    ],
  },
  {
    title: "Steering Committee",
    layout: "wide",
    members: [
      { name: "Abhijit Bhowmik", affiliation: "American International University-Bangladesh, Bangladesh" },
      { name: "Achin Bhowmik", affiliation: "Stanford University, Starkey, USA" },
      { name: "Debajyoti Karmaker", affiliation: "RMIT University, Australia" },
      { name: "M Mostafizur Rahman", affiliation: "American International University-Bangladesh, Bangladesh" },
      { name: "M Shamim Kaiser", affiliation: "Jahangirnagar University, Bangladesh" },
      { name: "Md Saef Ullah Miah", affiliation: "American International University-Bangladesh, Bangladesh" },
    ],
  },
  {
    title: "General Chairs",
    layout: "single",
    members: [
      { name: "Achin Bhowmik", affiliation: "Stanford University, Starkey, USA" },
      { name: "Dip Nandi", affiliation: "American International University-Bangladesh, Bangladesh" },
      { name: "Mufti Mahmud", affiliation: "King Fahd University of Petroleum and Minerals, Saudi Arabia" },
    ],
  },
  {
    title: "Programme Chairs",
    layout: "wide",
    members: [
      { name: "David J Brown", affiliation: "Nottingham Trent University, UK" },
      { name: "M Shamim Kaiser", affiliation: "Jahangirnagar University, Bangladesh" },
      { name: "Mohammad Shamsul Arefin", affiliation: "CUET, Bangladesh" },
      { name: "Nazmul Siddique", affiliation: "Ulster University, UK" },
      { name: "Tabin Hasan", affiliation: "American International University-Bangladesh, Bangladesh" },
    ],
  },
  {
    title: "International Advisors",
    layout: "wide",
    members: [
      { name: "Anirban Bandyopadhyay", affiliation: "National Institute for Materials Science, Japan" },
      { name: "Ashfaqur Rahman", affiliation: "CSIRO, Australia" },
      { name: "David J Brown", affiliation: "Nottingham Trent University, UK" },
      { name: "Joarder Kamruzzaman", affiliation: "Federation University, Australia" },
      { name: "Junaida Sulaiman", affiliation: "UMPSA, Malaysia" },
      { name: "Kanad Ray", affiliation: "Amity University Rajasthan, India" },
      { name: "Kumar Pial Das", affiliation: "University of Louisiana at Lafayette, USA" },
      { name: "Md Atiqur Rahman Ahad", affiliation: "University of East London, UK" },
      { name: "Nilanjan Dey", affiliation: "Techno India New Town, India" },
      { name: "Ning Zhong", affiliation: "Maebashi Institute of Technology, Japan" },
      { name: "Noorhuzaimi Mohd Noor", affiliation: "UMPSA, Malaysia" },
      { name: "Shida Tan", affiliation: "NIST, USA" },
      { name: "Thippa Reddy Gadekallu", affiliation: "Zhejiang A & F University, China" },
    ],
  },
  {
    title: "Track Chairs",
    layout: "wide",
    members: [
      { name: "Kazi A Kalpoma", affiliation: "AUST, Bangladesh" },
      { name: "M M Mahbubul Syeed", affiliation: "IUB, Bangladesh" },
      { name: "Md. Mamun-Or-Rashid", affiliation: "Dhaka University, Bangladesh" },
      { name: "Nahar Sultana", affiliation: "American International University-Bangladesh, Bangladesh" },
      { name: "Razib Hayat Khan", affiliation: "IUB, Bangladesh" },
      { name: "Risala Tasin Khan", affiliation: "Jahangirnagar University, Bangladesh" },
      { name: "Sheak Rashed Haider Noori", affiliation: "Daffodil International University, Bangladesh" },
    ],
  },
  {
    title: "Keynote & Award Chairs",
    layout: "single",
    members: [
      { name: "Manzur H Khan", affiliation: "American International University-Bangladesh, Bangladesh" },
      { name: "Shamim Al Mamun", affiliation: "Jahangirnagar University, Bangladesh" },
    ],
  },
  {
    title: "Special Session Chairs",
    layout: "single",
    members: [
      { name: "Cosimo Ieracitano", affiliation: "University of Reggio Calabria, Italy" },
      { name: "Farjana Z Eishita", affiliation: "Idaho State University, USA" },
    ],
  },
  {
    title: "Tutorial Chairs",
    layout: "wide",
    members: [
      { name: "M Arifur Rahman", affiliation: "Nottingham Trent University, UK" },
      { name: "Marzia Hoque Tania", affiliation: "University of New South Wales, Australia" },
      { name: "Tanu Wadhera", affiliation: "Indian Institute of Information Technology Una, India" },
    ],
  },
  {
    title: "Publicity Chairs",
    layout: "wide",
    members: [
      { name: "Md. Jarez Miah", affiliation: "BUET, Bangladesh" },
      { name: "Md. Sazzadur Rahman", affiliation: "Jahangirnagar University, Bangladesh" },
      { name: "Muhammad Asif Hossain Khan", affiliation: "Dhaka University, Bangladesh" },
      { name: "Sayed Mohsin Reza", affiliation: "Penn State University Harrisburg, USA" },
      { name: "Shamim Al Mamun", affiliation: "Jahangirnagar University, Bangladesh" },
      { name: "Vimbi Viswan", affiliation: "University of Technology and Applied Sciences Sohar, Oman" },
      { name: "VN Manjunath Aradhya", affiliation: "JSS Science and Technology University, India" },
    ],
  },
  {
    title: "Technical Chairs",
    layout: "single",
    members: [
      { name: "Mashiour Rahman", affiliation: "AIUB, Bangladesh" },
      { name: "Md. Asraf Ali", affiliation: "Khwaja Yunus Ali University, Bangladesh" },
      { name: "Ashraf Uddin", affiliation: "American International University-Bangladesh, Bangladesh" },
    ],
  },
  {
    title: "Publications Chairs",
    layout: "single",
    members: [
      { name: "Debajyoti Karmaker", affiliation: "RMIT University, Australia" },
      { name: "Muhammad Firoz Mridha", affiliation: "American International University-Bangladesh, Bangladesh" },
    ],
  },
  {
    title: "Executive Roles",
    layout: "single",
    members: [
      { name: "Abhijit Bhowmik", affiliation: "Organising Chair — American International University-Bangladesh" },
      { name: "Md Saef Ullah Miah", affiliation: "Conference Secretary — American International University-Bangladesh" },
      { name: "M Mostafizur Rahman", affiliation: "Finance Chair — American International University-Bangladesh" },
    ],
  },
  {
    title: "Specialized Chairs",
    layout: "single",
    members: [
      { name: "Md. Manirul Islam", affiliation: "Sponsorship Chair — American International University-Bangladesh" },
      { name: "Mohammad Saidur Rahman", affiliation: "Competition Chair — RMIT, Australia" },
      { name: "Mohammad Saiedur Rahaman", affiliation: "Workshop Chair — Central Queensland University, Australia" },
    ],
  },
  {
    title: "Webmasters",
    layout: "single",
    members: [
      { name: "S M Abdullah Shafi", affiliation: "American International University-Bangladesh, Bangladesh" },
      { name: "Md Tanzeem Rahat", affiliation: "American International University-Bangladesh, Bangladesh" },
    ],
  },
  {
    title: "Technical Committee Members",
    layout: "wide",
    members: [
      { name: "Azm Ehtesham Chowdhury", affiliation: "Murdoch University, Australia" },
      { name: "Francis Palma", affiliation: "University of New Brunswick, Canada" },
      { name: "Gollam Rabby", affiliation: "Hannover, Germany" },
      { name: "Mazid Ul Haque", affiliation: "American International University-Bangladesh, Bangladesh" },
      { name: "Md Akbar Hossain", affiliation: "Eastern Institute of Technology, New Zealand" },
      { name: "Md Mehedi Hasan", affiliation: "American International University-Bangladesh, Bangladesh" },
      { name: "Md. Masuduzzaman", affiliation: "McMaster University, Canada" },
      { name: "Rubaiyat Islam Sadat", affiliation: "Mulytic Labs GmbH, Germany" },
      { name: "Sabbir Ahmed", affiliation: "University of South Australia, Australia" },
      { name: "Sanzar Adnan Alam", affiliation: "IUB, Bangladesh" },
      { name: "Saydul Akbar Murad", affiliation: "University of Southern Mississippi, USA" },
      { name: "Sharfuddin Mahmood", affiliation: "American International University-Bangladesh, Bangladesh" },
      { name: "Victor Stany Rozario", affiliation: "American International University-Bangladesh, Bangladesh" },
      { name: "Mohaimen-Bin-Noor", affiliation: "American International University-Bangladesh, Bangladesh" },
       { name: "Md. Al-Amin", affiliation: "American International University-Bangladesh, Bangladesh" },
      { name: "Tanvir Ahmed", affiliation: "American International University-Bangladesh, Bangladesh" },
      { name: "Rifath Mahmud", affiliation: "American International University-Bangladesh, Bangladesh" },
    ],
  },
];
