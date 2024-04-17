// "use client"
// import ViewTeam from '@/components/exercises/page';
// import moment from 'moment';
// import Link from 'next/link';
// import { useEffect, useState } from 'react';

// export default function Home({ params }: { params: { id: string } }) {
//   const { id } = params
//   const [match, setMatch] = useState({
//     Stadium: {},
//     capacity: 0,
//     datetime: '',
//     gameOver: false,
//     homeTeam: {},
//     interval: { interval: false, endOfInterval: false },
//     result: [0, 0],
//     updatedAt: "",
//     createdAt: "",
//     visitingTeam: {},
//     _id: {},
//     __v: 0,
//   })

  

//   useEffect(() => {
//     httpRequest()
//   }, []);

//   const httpRequest = async () => {
//     console.log('requisitando')
//     const response = await fetch(`/api/match/${id}`)
//     const data = await response.json()
//     console.log(data.match)
//     setMatch(data.match)
//   }

//   return (
//     <div >
//       <div
//         style={{
//           display: 'flex', justifyContent: 'space-evenly', alignItems: 'center', flexDirection: 'row', flexWrap: 'wrap', padding: 10,
//         }}
//       >
//         <ViewTeam team={match.homeTeam} />
//         <div>
//           <div
//             style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column' }}
//           >
//             <h2>{match.gameOver ? 'Partida Agendada' : 'Partida Encerrada'}</h2>
//             <h3>
//               {match.result[0]}
//               x
//               {match.result[1]}
//             </h3>
//             <h4>{moment(match.datetime).format('LLLL')}</h4>
//           </div>
//           <div
//             style={{padding: 5}}
//           >
//             <p style={{textAlign: 'left'}}>Gol</p>
//             <p style={{textAlign: 'left'}}>Cartao Amarelo</p>
//             <p style={{textAlign: 'right'}}>Substituição</p>
//             <p style={{textAlign: 'left'}}>Gol</p>
//           </div>
//           <div>

//           </div>
//         </div>
//         <ViewTeam team={match.visitingTeam} />
//       </div>
//     </div>
//   );
// }
